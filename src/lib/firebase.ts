// Zero-dependency Cloud Firestore REST client for Hack With Avanthi 2026.
// Uses VITE_FIREBASE_PROJECT_ID and VITE_FIREBASE_API_KEY from environment variables.

const PROJECT_ID = (import.meta.env?.["VITE_FIREBASE_PROJECT_ID"] as string | undefined)?.trim() || "";
const API_KEY = (import.meta.env?.["VITE_FIREBASE_API_KEY"] as string | undefined)?.trim() || "";

export function isFirebaseConfigured(): boolean {
  return Boolean(PROJECT_ID && API_KEY);
}

export function getFirebaseProjectId(): string {
  return PROJECT_ID;
}

function baseUrl(): string {
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(PROJECT_ID)}/databases/(default)/documents`;
}

function docUrl(collection: string, docId: string): string {
  return `${baseUrl()}/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}?key=${encodeURIComponent(API_KEY)}`;
}

function collectionUrl(collection: string, pageToken?: string): string {
  const tokenParam = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : "";
  return `${baseUrl()}/${encodeURIComponent(collection)}?pageSize=500${tokenParam}&key=${encodeURIComponent(API_KEY)}`;
}

interface FirestoreDoc {
  name?: string;
  fields?: {
    payload?: { stringValue?: string };
    updatedAt?: { stringValue?: string };
  };
}

export async function firestoreSetDoc<T>(collection: string, docId: string, data: T): Promise<void> {
  if (!isFirebaseConfigured()) return;
  const res = await fetch(docUrl(collection, docId), {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fields: {
        payload: { stringValue: JSON.stringify(data) },
        updatedAt: { stringValue: new Date().toISOString() },
      },
    }),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`Firestore write failed (${collection}/${docId}): ${res.status} ${msg}`);
  }
}

export async function firestoreDeleteDoc(collection: string, docId: string): Promise<void> {
  if (!isFirebaseConfigured()) return;
  const res = await fetch(docUrl(collection, docId), { method: "DELETE" });
  if (!res.ok && res.status !== 404) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`Firestore delete failed (${collection}/${docId}): ${res.status} ${msg}`);
  }
}

export async function firestoreGetDoc<T>(collection: string, docId: string): Promise<T | null> {
  if (!isFirebaseConfigured()) return null;
  const res = await fetch(docUrl(collection, docId));
  if (res.status === 404) return null;
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`Firestore read failed (${collection}/${docId}): ${res.status} ${msg}`);
  }
  const doc = (await res.json()) as FirestoreDoc;
  const raw = doc.fields?.payload?.stringValue;
  if (!raw) return null;
  return JSON.parse(raw) as T;
}

export async function firestoreListCollection<T>(collection: string): Promise<T[]> {
  if (!isFirebaseConfigured()) return [];
  const items: T[] = [];
  let pageToken: string | undefined;

  do {
    const res = await fetch(collectionUrl(collection, pageToken));
    if (res.status === 404) return items;
    if (!res.ok) {
      const msg = await res.text().catch(() => res.statusText);
      throw new Error(`Firestore list failed (${collection}): ${res.status} ${msg}`);
    }
    const body = (await res.json()) as { documents?: FirestoreDoc[]; nextPageToken?: string };
    if (body.documents) {
      for (const doc of body.documents) {
        const raw = doc.fields?.payload?.stringValue;
        if (raw) {
          try {
            items.push(JSON.parse(raw) as T);
          } catch {
            // skip malformed document
          }
        }
      }
    }
    pageToken = body.nextPageToken;
  } while (pageToken);

  return items;
}
