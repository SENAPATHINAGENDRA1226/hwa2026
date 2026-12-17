import { academicYears, type AcademicYear } from "@/lib/types";

export function AcademicYearSelect<Option extends string = never>({
  value,
  onChange,
  extra,
}: {
  value: AcademicYear | Option;
  onChange: (year: AcademicYear | NoInfer<Option>) => void;
  extra?: { value: Option; label: string } | undefined;
}) {
  return (
    <label className="mb-4 inline-flex flex-wrap items-center gap-3 text-sm font-semibold">
      Academic year
      <select
        className="rounded-md border border-border bg-background px-3 py-2 text-foreground"
        value={value}
        onChange={(event) => onChange(event.target.value as AcademicYear | Option)}
      >
        {extra && <option value={extra.value}>{extra.label}</option>}
        {academicYears.map((year) => <option key={year} value={year}>{year}</option>)}
      </select>
    </label>
  );
}
