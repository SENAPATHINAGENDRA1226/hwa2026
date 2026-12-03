import {
  Team,
  Round1Evaluation,
  Round1Selection,
  Round2Evaluation,
  FinalResult,
  ResultPublication,
  CertificateRecord,
  CertificateTemplate,
  AuditLog,
  CertificateCategory,
  PaymentStatus,
} from "./types";
import {
  isFirebaseConfigured,
  getFirebaseProjectId,
  firestoreSetDoc,
  firestoreDeleteDoc,
  firestoreGetDoc,
  firestoreListCollection,
} from "./firebase";

const STORAGE_KEY_PREFIX = "hwa_2026_prod_";

const inMemoryStore: Record<string, string> = {};

function isBrowser(): boolean {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined" && window.localStorage !== null;
  } catch {
    return false;
  }
}

function getItem<T>(key: string, defaultValue: T): T {
  const fullKey = STORAGE_KEY_PREFIX + key;
  if (isBrowser()) {
    try {
      const raw = localStorage.getItem(fullKey);
      if (raw !== null) return JSON.parse(raw) as T;
    } catch {
      // fall through to memory store
    }
  }
  if (inMemoryStore[fullKey] !== undefined) {
    try {
      return JSON.parse(inMemoryStore[fullKey]!) as T;
    } catch {
      return defaultValue;
    }
  }
  return defaultValue;
}

function setItem<T>(key: string, value: T): void {
  const fullKey = STORAGE_KEY_PREFIX + key;
  const serialized = JSON.stringify(value);
  inMemoryStore[fullKey] = serialized;

  if (isBrowser()) {
    try {
      localStorage.setItem(fullKey, serialized);
    } catch (err) {
      console.warn("localStorage write failed, using in-memory store:", err);
    }
  }
}

class HwaDatabase {
  private pendingWrites = new Set<Promise<void>>();
  private listeners = new Set<() => void>();
  private syncPromise: Promise<void> | null = null;
  private lastCloudError: string | null = null;
  private lastSyncedAt: string | null = null;

  constructor() {
    this.ensureInitialized();
  }

  getCloudStatus() {
    return {
      configured: isFirebaseConfigured(),
      projectId: getFirebaseProjectId(),
      lastError: this.lastCloudError,
      lastSyncedAt: this.lastSyncedAt,
    };
  }

  private cloudWrite(fn: () => Promise<void>) {
    if (!isFirebaseConfigured()) return;
    const p = fn()
      .then(() => {
        this.lastCloudError = null;
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : String(err);
        this.lastCloudError = msg;
        console.error("Cloud Firestore sync error:", err);
      })
      .finally(() => {
        this.pendingWrites.delete(p);
      });
    this.pendingWrites.add(p);
  }

  async flushCloudWrites(): Promise<void> {
    if (this.pendingWrites.size === 0) return;
    await Promise.all(Array.from(this.pendingWrites));
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch {
        // ignore listener errors
      }
    }
  }

  async syncFromCloud(): Promise<void> {
    if (!isFirebaseConfigured()) return;
    if (this.syncPromise) return this.syncPromise;

    this.syncPromise = (async () => {
      try {
        const [
          teams,
          r1Evals,
          r1Selections,
          r2Evals,
          finalResults,
          certificates,
          auditLogs,
          r1Pub,
          finalPub,
          certTemplate,
        ] = await Promise.all([
          firestoreListCollection<Team>("hwa_teams"),
          firestoreListCollection<Round1Evaluation>("hwa_r1_evals"),
          firestoreListCollection<Round1Selection>("hwa_r1_selections"),
          firestoreListCollection<Round2Evaluation>("hwa_r2_evals"),
          firestoreListCollection<FinalResult>("hwa_final_results"),
          firestoreListCollection<CertificateRecord>("hwa_certificates"),
          firestoreListCollection<AuditLog>("hwa_audit_logs"),
          firestoreGetDoc<ResultPublication>("hwa_settings", "round_1_pub"),
          firestoreGetDoc<ResultPublication>("hwa_settings", "final_pub"),
          firestoreGetDoc<CertificateTemplate>("hwa_settings", "certificate_template"),
        ]);

        teams.sort((a, b) => a.teamId.localeCompare(b.teamId));
        auditLogs.sort((a, b) => b.timestamp.localeCompare(a.timestamp));

        setItem("teams", teams);
        setItem("round_1_evaluations", r1Evals);
        setItem("round_1_selections", r1Selections);
        setItem("round_2_evaluations", r2Evals);
        setItem("final_results", finalResults);
        setItem("certificate_records", certificates);
        if (auditLogs.length > 0) {
          setItem("audit_logs", auditLogs.slice(0, 100));
        }

        const pubs: ResultPublication[] = [
          r1Pub ?? { round: "round_1", isPublished: false },
          finalPub ?? { round: "final", isPublished: false },
        ];
        setItem("result_publications", pubs);

        if (certTemplate) {
          setItem("certificate_template", certTemplate);
        }

        this.lastCloudError = null;
        this.lastSyncedAt = new Date().toISOString();
        this.notifyListeners();
      } catch (err) {
        this.lastCloudError = err instanceof Error ? err.message : String(err);
        console.error("Failed to sync from Firestore:", err);
        this.notifyListeners();
      } finally {
        this.syncPromise = null;
      }
    })();

    return this.syncPromise;
  }

  private ensureInitialized() {
    if (getItem<Team[] | null>("teams", null) === null) {
      setItem("teams", []);
      setItem("round_1_evaluations", []);
      setItem("round_1_selections", []);
      setItem("round_2_evaluations", []);
      setItem("final_results", []);
      setItem("result_publications", [
        { round: "round_1", isPublished: false },
        { round: "final", isPublished: false },
      ]);
      setItem("certificate_records", []);
      setItem("audit_logs", [
        {
          id: "log-init",
          action: "SYSTEM_INITIALIZED",
          performedBy: "Super Admin",
          timestamp: new Date().toISOString(),
          details: { initializedTeams: 0 },
        },
      ]);
    }
  }

  // TEAMS
  getTeams(): Team[] {
    return getItem<Team[]>("teams", []);
  }

  getTeam(teamId: string): Team | undefined {
    return this.getTeams().find((t) => t.teamId.toLowerCase() === teamId.toLowerCase());
  }

  registerTeam(newTeamData: Omit<Team, "id" | "teamId" | "registeredAt">): Team {
    const teams = this.getTeams();
    const maxExisting = teams.reduce((max, t) => {
      const m = t.teamId.match(/(\d+)$/);
      const n = m ? Number(m[1]) : 0;
      return n > max ? n : max;
    }, 100);
    const nextNumber = Math.max(teams.length + 101, maxExisting + 1);
    const teamId = `HWA-2026-${nextNumber}`;
    const newTeam: Team = {
      ...newTeamData,
      id: `team-uuid-${Date.now()}`,
      teamId,
      registeredAt: new Date().toISOString(),
    };

    teams.push(newTeam);
    setItem("teams", teams);

    // Initial selection record
    const selections = this.getRound1Selections();
    const initialSelection: Round1Selection = {
      teamId,
      status: "pending_review",
    };
    selections.push(initialSelection);
    setItem("round_1_selections", selections);

    this.cloudWrite(async () => {
      await Promise.all([
        firestoreSetDoc("hwa_teams", newTeam.teamId, newTeam),
        firestoreSetDoc("hwa_r1_selections", newTeam.teamId, initialSelection),
      ]);
    });

    this.addAuditLog("TEAM_REGISTERED", "Student Portal", { teamId, teamName: newTeam.teamName });
    return newTeam;
  }

  async registerTeamAsync(newTeamData: Omit<Team, "id" | "teamId" | "registeredAt">): Promise<Team> {
    if (isFirebaseConfigured()) {
      const cloudTeams = await firestoreListCollection<Team>("hwa_teams");
      cloudTeams.sort((a, b) => a.teamId.localeCompare(b.teamId));
      setItem("teams", cloudTeams);
    }

    const teams = this.getTeams();
    const maxExisting = teams.reduce((max, t) => {
      const m = t.teamId.match(/(\d+)$/);
      const n = m ? Number(m[1]) : 0;
      return n > max ? n : max;
    }, 100);
    const nextNumber = Math.max(teams.length + 101, maxExisting + 1);
    const teamId = `HWA-2026-${nextNumber}`;
    const newTeam: Team = {
      ...newTeamData,
      id: `team-uuid-${Date.now()}`,
      teamId,
      registeredAt: new Date().toISOString(),
    };
    const initialSelection: Round1Selection = {
      teamId,
      status: "pending_review",
    };

    if (isFirebaseConfigured()) {
      await Promise.all([
        firestoreSetDoc("hwa_teams", newTeam.teamId, newTeam),
        firestoreSetDoc("hwa_r1_selections", newTeam.teamId, initialSelection),
      ]);
      this.lastCloudError = null;
      this.lastSyncedAt = new Date().toISOString();
    }

    teams.push(newTeam);
    setItem("teams", teams);
    const selections = this.getRound1Selections();
    selections.push(initialSelection);
    setItem("round_1_selections", selections);

    this.addAuditLog("TEAM_REGISTERED", "Student Portal", { teamId, teamName: newTeam.teamName });
    await this.flushCloudWrites();
    return newTeam;
  }

  verifyPayment(teamId: string, status: PaymentStatus, adminName = "Super Admin") {
    const teams = this.getTeams();
    const index = teams.findIndex((t) => t.teamId === teamId);
    if (index !== -1) {
      teams[index]!.paymentStatus = status;
      setItem("teams", teams);
      const updated = teams[index]!;
      this.cloudWrite(() => firestoreSetDoc("hwa_teams", updated.teamId, updated));
      this.addAuditLog("PAYMENT_STATUS_UPDATED", adminName, { teamId, status });
    }
  }

  checkInTeam(teamId: string, adminName = "Attendance Coordinator") {
    this.setTeamAttendance(teamId, "checked_in", adminName);
  }

  setTeamAttendance(teamId: string, status: "checked_in" | "pending", adminName = "Attendance Coordinator") {
    const teams = this.getTeams();
    const index = teams.findIndex((t) => t.teamId === teamId);
    if (index !== -1) {
      teams[index]!.attendanceStatus = status;
      setItem("teams", teams);
      const updated = teams[index]!;
      this.cloudWrite(() => firestoreSetDoc("hwa_teams", updated.teamId, updated));
      this.addAuditLog(
        status === "checked_in" ? "ATTENDANCE_CHECKED_IN" : "ATTENDANCE_RESET_PENDING",
        adminName,
        { teamId, status },
      );
    }
  }

  // ROUND 1 EVALUATION
  getRound1Evaluations(): Round1Evaluation[] {
    return getItem<Round1Evaluation[]>("round_1_evaluations", []);
  }

  getRound1EvaluationForTeam(teamId: string): Round1Evaluation | undefined {
    return this.getRound1Evaluations().find((e) => e.teamId === teamId);
  }

  saveRound1Evaluation(evaluation: Omit<Round1Evaluation, "id" | "totalScore" | "submittedAt">): Round1Evaluation {
    const pub = this.getRound1PublicationStatus();
    if (pub.isPublished) {
      throw new Error("Round 1 results are finalized. Further evaluations are locked.");
    }

    const evaluations = this.getRound1Evaluations();
    const totalScore =
      evaluation.criteria.innovation +
      evaluation.criteria.problemUnderstanding +
      evaluation.criteria.technicalFeasibility +
      evaluation.criteria.practicalImplementation +
      evaluation.criteria.presentation;

    const existingIndex = evaluations.findIndex((e) => e.teamId === evaluation.teamId);

    const record: Round1Evaluation = {
      ...evaluation,
      id: existingIndex !== -1 ? evaluations[existingIndex]!.id : `r1-eval-${Date.now()}`,
      totalScore,
      submittedAt: existingIndex !== -1 ? evaluations[existingIndex]!.submittedAt : new Date().toISOString(),
      updatedAt: existingIndex !== -1 ? new Date().toISOString() : undefined,
    };

    if (existingIndex !== -1) {
      evaluations[existingIndex] = record;
    } else {
      evaluations.push(record);
    }

    setItem("round_1_evaluations", evaluations);
    this.cloudWrite(() => firestoreSetDoc("hwa_r1_evals", record.teamId, record));
    this.addAuditLog(
      existingIndex !== -1 ? "ROUND_1_EVALUATION_UPDATED" : "ROUND_1_EVALUATION_SUBMITTED",
      evaluation.judgeName,
      { teamId: evaluation.teamId, totalScore },
    );
    return record;
  }

  // ROUND 1 SELECTION
  getRound1Selections(): Round1Selection[] {
    return getItem<Round1Selection[]>("round_1_selections", []);
  }

  getRound1SelectionForTeam(teamId: string): Round1Selection | undefined {
    return this.getRound1Selections().find((s) => s.teamId === teamId);
  }

  setRound1Selection(
    teamId: string,
    status: "pending_review" | "selected" | "not_selected",
    adminName = "Super Admin",
    notes?: string,
  ) {
    const pub = this.getRound1PublicationStatus();
    if (pub.isPublished) {
      throw new Error("Round 1 results have already been released and locked.");
    }

    const selections = this.getRound1Selections();
    const existing = selections.find((s) => s.teamId === teamId);
    if (existing) {
      existing.status = status;
      existing.selectedAt = new Date().toISOString();
      existing.selectedBy = adminName;
      if (notes) existing.notes = notes;
    } else {
      selections.push({
        teamId,
        status,
        selectedAt: new Date().toISOString(),
        selectedBy: adminName,
        notes,
      });
    }

    setItem("round_1_selections", selections);
    const updatedSelection = selections.find((s) => s.teamId === teamId);
    if (updatedSelection) {
      this.cloudWrite(() => firestoreSetDoc("hwa_r1_selections", teamId, updatedSelection));
    }
    this.addAuditLog("ROUND_1_SELECTION_UPDATED", adminName, { teamId, status });
  }

  batchSetRound1Selection(
    teamIds: string[],
    status: "selected" | "not_selected",
    adminName = "Super Admin",
  ) {
    const pub = this.getRound1PublicationStatus();
    if (pub.isPublished) {
      throw new Error("Round 1 results have already been released and locked.");
    }

    const selections = this.getRound1Selections();
    for (const teamId of teamIds) {
      const existing = selections.find((s) => s.teamId === teamId);
      if (existing) {
        existing.status = status;
        existing.selectedAt = new Date().toISOString();
        existing.selectedBy = adminName;
      } else {
        selections.push({
          teamId,
          status,
          selectedAt: new Date().toISOString(),
          selectedBy: adminName,
        });
      }
    }
    setItem("round_1_selections", selections);
    this.cloudWrite(async () => {
      const changed = selections.filter((s) => teamIds.includes(s.teamId));
      await Promise.all(changed.map((s) => firestoreSetDoc("hwa_r1_selections", s.teamId, s)));
    });
    this.addAuditLog("ROUND_1_BATCH_SELECTION", adminName, { count: teamIds.length, status });
  }

  // ROUND 1 PUBLICATION & CERTIFICATES (Category A)
  getRound1PublicationStatus(): ResultPublication {
    const publications = getItem<ResultPublication[]>("result_publications", []);
    return (
      publications.find((p) => p.round === "round_1") ?? {
        round: "round_1",
        isPublished: false,
      }
    );
  }

  publishRound1Results(adminName = "Super Admin") {
    const teams = this.getTeams();
    const selections = this.getRound1Selections();
    const evaluations = this.getRound1Evaluations();

    const selectedCount = selections.filter((s) => s.status === "selected").length;
    const notSelectedCount = selections.filter((s) => s.status === "not_selected").length;

    if (selectedCount === 0) {
      throw new Error("Cannot release Round 1 results: No teams have been selected for Round 2.");
    }

    const publications = getItem<ResultPublication[]>("result_publications", []);
    const pubIndex = publications.findIndex((p) => p.round === "round_1");

    const record: ResultPublication = {
      round: "round_1",
      isPublished: true,
      publishedAt: new Date().toISOString(),
      publishedBy: adminName,
      stats: {
        totalTeams: teams.length,
        evaluatedTeams: evaluations.length,
        selectedCount,
        notSelectedCount,
      },
    };

    if (pubIndex !== -1) {
      publications[pubIndex] = record;
    } else {
      publications.push(record);
    }
    setItem("result_publications", publications);
    this.cloudWrite(() => firestoreSetDoc("hwa_settings", "round_1_pub", record));

    // AUTO-GENERATE CATEGORY A CERTIFICATES FOR NON-SELECTED TEAMS
    this.issueCategoryACertificates(adminName);

    this.addAuditLog("ROUND_1_RESULTS_RELEASED", adminName, record.stats ?? {});
    return record;
  }

  // ROUND 2 EVALUATION
  getRound2Evaluations(): Round2Evaluation[] {
    return getItem<Round2Evaluation[]>("round_2_evaluations", []);
  }

  getRound2EvaluationForTeam(teamId: string): Round2Evaluation | undefined {
    return this.getRound2Evaluations().find((e) => e.teamId === teamId);
  }

  saveRound2Evaluation(evaluation: Omit<Round2Evaluation, "id" | "totalScore" | "submittedAt">): Round2Evaluation {
    const pub = this.getFinalPublicationStatus();
    if (pub.isPublished) {
      throw new Error("Final results have been published. Round 2 evaluations are locked.");
    }

    // Must be selected in Round 1
    const selection = this.getRound1SelectionForTeam(evaluation.teamId);
    if (!selection || selection.status !== "selected") {
      throw new Error("Team is not eligible for Round 2 evaluation.");
    }

    const evaluations = this.getRound2Evaluations();
    const totalScore =
      evaluation.criteria.innovation +
      evaluation.criteria.problemUnderstanding +
      evaluation.criteria.technicalFeasibility +
      evaluation.criteria.practicalImplementation +
      evaluation.criteria.presentation;

    const existingIndex = evaluations.findIndex((e) => e.teamId === evaluation.teamId);

    const record: Round2Evaluation = {
      ...evaluation,
      id: existingIndex !== -1 ? evaluations[existingIndex]!.id : `r2-eval-${Date.now()}`,
      totalScore,
      submittedAt: existingIndex !== -1 ? evaluations[existingIndex]!.submittedAt : new Date().toISOString(),
      updatedAt: existingIndex !== -1 ? new Date().toISOString() : undefined,
    };

    if (existingIndex !== -1) {
      evaluations[existingIndex] = record;
    } else {
      evaluations.push(record);
    }

    setItem("round_2_evaluations", evaluations);
    this.cloudWrite(() => firestoreSetDoc("hwa_r2_evals", record.teamId, record));
    this.addAuditLog(
      existingIndex !== -1 ? "ROUND_2_EVALUATION_UPDATED" : "ROUND_2_EVALUATION_SUBMITTED",
      evaluation.judgeName,
      { teamId: evaluation.teamId, totalScore },
    );
    return record;
  }

  // FINAL RESULTS
  getFinalResults(): FinalResult[] {
    return getItem<FinalResult[]>("final_results", []);
  }

  getFinalPublicationStatus(): ResultPublication {
    const publications = getItem<ResultPublication[]>("result_publications", []);
    return (
      publications.find((p) => p.round === "final") ?? {
        round: "final",
        isPublished: false,
      }
    );
  }

  setFinalRankings(
    winnerTeamId: string,
    runnerUpTeamId: string,
    thirdPlaceTeamId?: string,
    adminName = "Super Admin",
  ) {
    if (winnerTeamId === runnerUpTeamId) {
      throw new Error("Duplicate position error: Winner and Runner-Up cannot be the same team.");
    }
    if (thirdPlaceTeamId && (thirdPlaceTeamId === winnerTeamId || thirdPlaceTeamId === runnerUpTeamId)) {
      throw new Error("Duplicate position error: Third place cannot be identical to Winner or Runner-Up.");
    }

    const r1Selections = this.getRound1Selections();
    const r2Teams = r1Selections.filter((s) => s.status === "selected").map((s) => s.teamId);

    if (!r2Teams.includes(winnerTeamId) || !r2Teams.includes(runnerUpTeamId)) {
      throw new Error("Selected winners must be teams that qualified for Round 2.");
    }

    const finalResults: FinalResult[] = [];
    const timestamp = new Date().toISOString();

    for (const teamId of r2Teams) {
      let position: FinalResult["position"] = "finalist";
      if (teamId === winnerTeamId) position = "first_place";
      else if (teamId === runnerUpTeamId) position = "second_place";
      else if (thirdPlaceTeamId && teamId === thirdPlaceTeamId) position = "third_place";

      finalResults.push({
        teamId,
        position,
        finalizedAt: timestamp,
        finalizedBy: adminName,
      });
    }

    setItem("final_results", finalResults);
    this.cloudWrite(async () => {
      await Promise.all(finalResults.map((r) => firestoreSetDoc("hwa_final_results", r.teamId, r)));
    });
    this.addAuditLog("FINAL_RANKINGS_UPDATED", adminName, {
      winnerTeamId,
      runnerUpTeamId,
      thirdPlaceTeamId,
    });
  }

  publishFinalResults(adminName = "Super Admin") {
    const finalResults = this.getFinalResults();
    const winner = finalResults.find((r) => r.position === "first_place");
    const runnerUp = finalResults.find((r) => r.position === "second_place");

    if (!winner || !runnerUp) {
      throw new Error("Cannot release final results: 1st Place (Winner) and 2nd Place (Runner-Up) must be selected.");
    }

    const publications = getItem<ResultPublication[]>("result_publications", []);
    const pubIndex = publications.findIndex((p) => p.round === "final");

    const record: ResultPublication = {
      round: "final",
      isPublished: true,
      publishedAt: new Date().toISOString(),
      publishedBy: adminName,
      stats: {
        totalTeams: this.getTeams().length,
        evaluatedTeams: this.getRound2Evaluations().length,
        winnerTeamId: winner.teamId,
        runnerUpTeamId: runnerUp.teamId,
      },
    };

    if (pubIndex !== -1) {
      publications[pubIndex] = record;
    } else {
      publications.push(record);
    }
    setItem("result_publications", publications);
    this.cloudWrite(() => firestoreSetDoc("hwa_settings", "final_pub", record));

    // AUTO-GENERATE CATEGORY B CERTIFICATES FOR ROUND 2 TEAMS
    this.issueCategoryBCertificates(adminName);

    this.addAuditLog("FINAL_RESULTS_RELEASED", adminName, record.stats ?? {});
    return record;
  }

  // CERTIFICATES
  getCertificateRecords(): CertificateRecord[] {
    return getItem<CertificateRecord[]>("certificate_records", []);
  }

  getCertificatesForTeam(teamId: string): CertificateRecord[] {
    return this.getCertificateRecords().filter((c) => c.teamId === teamId);
  }

  private hasMemberCertificate(
    certs: CertificateRecord[],
    teamId: string,
    member: { name: string; email: string },
  ): boolean {
    const targetName = member.name.trim().toLowerCase();
    const targetEmail = member.email.trim().toLowerCase();
    return certs.some(
      (c) =>
        c.teamId === teamId &&
        c.recipientName.trim().toLowerCase() === targetName &&
        (!targetEmail || c.recipientEmail.trim().toLowerCase() === targetEmail),
    );
  }

  ensureTeamCertificates(teamId: string): CertificateRecord[] {
    const team = this.getTeam(teamId);
    if (!team) return [];

    const r1Pub = this.getRound1PublicationStatus();
    const finalPub = this.getFinalPublicationStatus();
    const r1Selection = this.getRound1SelectionForTeam(teamId);
    const finalResults = this.getFinalResults();
    const teamFinal = finalResults.find((r) => r.teamId === teamId);

    // If no round results are published yet, return existing
    if (!r1Pub.isPublished && !finalPub.isPublished) {
      return this.getCertificatesForTeam(teamId);
    }

    const certs = this.getCertificateRecords();
    let updated = false;

    let category: CertificateCategory = "round_1_participation";
    let templateType = "participation_round_1";

    if (finalPub.isPublished && teamFinal) {
      if (teamFinal.position === "first_place") {
        category = "winner";
        templateType = "champion_1st";
      } else if (teamFinal.position === "second_place") {
        category = "runner_up";
        templateType = "runner_up_2nd";
      } else if (teamFinal.position === "third_place") {
        category = "third_place";
        templateType = "third_place_3rd";
      } else {
        category = "round_2_participation";
        templateType = "round_2_finalist";
      }
    } else if (r1Pub.isPublished) {
      if (r1Selection?.status === "selected") {
        if (!finalPub.isPublished) {
          return this.getCertificatesForTeam(teamId);
        }
      } else {
        category = "round_1_participation";
        templateType = "participation_round_1";
      }
    }

    const createdCerts: CertificateRecord[] = [];
    for (const member of team.members) {
      if (!member.name.trim()) continue;
      const exists = this.hasMemberCertificate(certs, team.teamId, member);
      if (!exists) {
        updated = true;
        const certId = `HWA-CERT-${category === "round_1_participation" ? "R1" : "R2"}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        const newCert: CertificateRecord = {
          id: `cert-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          certificateId: certId,
          teamId: team.teamId,
          teamName: team.teamName,
          recipientName: member.name,
          recipientEmail: member.email,
          category,
          issuedAt: new Date().toISOString(),
          verificationCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
          template: templateType,
        };
        certs.push(newCert);
        createdCerts.push(newCert);
      }
    }

    if (updated) {
      setItem("certificate_records", certs);
      this.cloudWrite(async () => {
        await Promise.all(createdCerts.map((c) => firestoreSetDoc("hwa_certificates", c.certificateId, c)));
      });
    }

    return this.getCertificatesForTeam(teamId);
  }

  getCertificateById(certId: string): CertificateRecord | undefined {
    return this.getCertificateRecords().find(
      (c) => c.certificateId.toLowerCase() === certId.toLowerCase(),
    );
  }

  getCertificateTemplate(): CertificateTemplate | null {
    return getItem<CertificateTemplate | null>("certificate_template", null);
  }

  saveCertificateTemplate(template: CertificateTemplate) {
    setItem("certificate_template", template);
    this.cloudWrite(() => firestoreSetDoc("hwa_settings", "certificate_template", template));
    this.addAuditLog("CERTIFICATE_TEMPLATE_SAVED", template.updatedBy, {
      updatedAt: template.updatedAt,
      nameYPercent: template.nameYPercent,
    });
  }

  clearCertificateTemplate() {
    if (isBrowser()) {
      try {
        localStorage.removeItem(STORAGE_KEY_PREFIX + "certificate_template");
      } catch {}
    }
    delete inMemoryStore[STORAGE_KEY_PREFIX + "certificate_template"];
    this.cloudWrite(() => firestoreDeleteDoc("hwa_settings", "certificate_template"));
    this.addAuditLog("CERTIFICATE_TEMPLATE_CLEARED", "Super Admin", {});
  }

  private issueCategoryACertificates(adminName: string) {
    const selections = this.getRound1Selections();
    const notSelectedTeamIds = selections.filter((s) => s.status === "not_selected").map((s) => s.teamId);
    const teams = this.getTeams().filter((t) => notSelectedTeamIds.includes(t.teamId));
    const certs = this.getCertificateRecords();

    const createdCerts: CertificateRecord[] = [];
    let count = 0;
    for (const team of teams) {
      for (const member of team.members) {
        if (!member.name.trim()) continue;
        // Guard against duplicate
        const exists = this.hasMemberCertificate(certs, team.teamId, member);
        if (!exists) {
          count++;
          const certId = `HWA-CERT-R1-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
          const newCert: CertificateRecord = {
            id: `cert-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            certificateId: certId,
            teamId: team.teamId,
            teamName: team.teamName,
            recipientName: member.name,
            recipientEmail: member.email,
            category: "round_1_participation",
            issuedAt: new Date().toISOString(),
            verificationCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
            template: "participation_round_1",
          };
          certs.push(newCert);
          createdCerts.push(newCert);
        }
      }
    }
    setItem("certificate_records", certs);
    if (createdCerts.length > 0) {
      this.cloudWrite(async () => {
        await Promise.all(createdCerts.map((c) => firestoreSetDoc("hwa_certificates", c.certificateId, c)));
      });
    }
    this.addAuditLog("CATEGORY_A_CERTIFICATES_ISSUED", adminName, { generatedCount: count });
  }

  private issueCategoryBCertificates(adminName: string) {
    const finalResults = this.getFinalResults();
    const teams = this.getTeams();
    const certs = this.getCertificateRecords();
    const createdCerts: CertificateRecord[] = [];

    let count = 0;
    for (const res of finalResults) {
      const team = teams.find((t) => t.teamId === res.teamId);
      if (!team) continue;

      let cat: CertificateCategory = "round_2_participation";
      let tmpl = "round_2_finalist";
      if (res.position === "first_place") {
        cat = "winner";
        tmpl = "champion_1st";
      } else if (res.position === "second_place") {
        cat = "runner_up";
        tmpl = "runner_up_2nd";
      } else if (res.position === "third_place") {
        cat = "third_place";
        tmpl = "third_place_3rd";
      }

      for (const member of team.members) {
        if (!member.name.trim()) continue;
        // Prevent duplicate assignment
        const exists = this.hasMemberCertificate(certs, team.teamId, member);
        if (!exists) {
          count++;
          const certId = `HWA-CERT-R2-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
          const newCert: CertificateRecord = {
            id: `cert-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            certificateId: certId,
            teamId: team.teamId,
            teamName: team.teamName,
            recipientName: member.name,
            recipientEmail: member.email,
            category: cat,
            issuedAt: new Date().toISOString(),
            verificationCode: Math.random().toString(36).substring(2, 10).toUpperCase(),
            template: tmpl,
          };
          certs.push(newCert);
          createdCerts.push(newCert);
        }
      }
    }
    setItem("certificate_records", certs);
    if (createdCerts.length > 0) {
      this.cloudWrite(async () => {
        await Promise.all(createdCerts.map((c) => firestoreSetDoc("hwa_certificates", c.certificateId, c)));
      });
    }
    this.addAuditLog("CATEGORY_B_CERTIFICATES_ISSUED", adminName, { generatedCount: count });
  }

  // AUDIT LOGS
  getAuditLogs(): AuditLog[] {
    return getItem<AuditLog[]>("audit_logs", []);
  }

  addAuditLog(action: string, performedBy: string, details: Record<string, unknown>) {
    const logs = this.getAuditLogs();
    const entry: AuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      action,
      performedBy,
      timestamp: new Date().toISOString(),
      details,
    };
    logs.unshift(entry);
    setItem("audit_logs", logs.slice(0, 100)); // retain last 100
    this.cloudWrite(() => firestoreSetDoc("hwa_audit_logs", entry.id, entry));
  }

  // RESET / RE-SEED
  resetToDefault() {
    for (const key of Object.keys(inMemoryStore)) {
      delete inMemoryStore[key];
    }
    if (isBrowser()) {
      try {
        localStorage.removeItem(STORAGE_KEY_PREFIX + "teams");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "round_1_evaluations");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "round_1_selections");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "round_2_evaluations");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "final_results");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "result_publications");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "certificate_records");
        localStorage.removeItem(STORAGE_KEY_PREFIX + "audit_logs");
      } catch {}
    }
    this.ensureInitialized();
  }
}

export const db = new HwaDatabase();
