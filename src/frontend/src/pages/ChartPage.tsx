import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { FlaskConical, Info, Search, Thermometer } from "lucide-react";
import { useState } from "react";
import { useFilmChart } from "../hooks/useFilmChart";

// Full process steps shown for every film entry
const PROCESS_LEGEND = [
  { label: "PreSoak", sub: "Before Developer" },
  { label: "Developer", sub: "D-76 1:1" },
  { label: "Fixer", sub: "5 min" },
  { label: "Wash", sub: "After Fixer" },
  { label: "Hypoclear", sub: "2 min" },
  { label: "Final Wash", sub: "After Hypoclear" },
  { label: "Photo-Flo", sub: "30 sec" },
  { label: "Dry", sub: "20 min" },
] as const;

// Chemical agitation reference cards
const CHEMICAL_GUIDE = [
  {
    key: "presoak",
    label: "PreSoak",
    time: "30 sec",
    agitation: "Fill and empty the tank with water for a total of 30 seconds",
  },
  {
    key: "fixer",
    label: "Fixer",
    time: "5 min",
    agitation:
      "Agitate for the first 1 minute, then 10 seconds every minute after",
  },
  {
    key: "wash",
    label: "Wash",
    time: "30 sec",
    agitation: "Fill and empty the tank with water for a total of 30 seconds",
  },
  {
    key: "hypoclear",
    label: "Hypoclear",
    time: "2 min",
    agitation: "Agitate the entire time",
  },
  {
    key: "finalwash",
    label: "Final Wash",
    time: "5 min",
    agitation: "Cylinder wash",
  },
  {
    key: "photoflo",
    label: "Photo-Flo",
    time: "30 sec",
    agitation: "No agitation",
  },
  {
    key: "dry",
    label: "Dry",
    time: "20 min",
    agitation: "Hang film to dry in cabinet for 20 minutes",
  },
];

// Per-film process row: all steps in order with the D76 1:1 dev time in the middle
function FilmProcessRow({
  devTime,
  label,
}: {
  devTime: string;
  label: string;
}) {
  const steps = [
    { step: "PreSoak", time: "30 sec", accent: false },
    { step: label, time: devTime, accent: true },
    { step: "Fixer", time: "5 min", accent: false },
    { step: "Wash", time: "30 sec", accent: false },
    { step: "Hypoclear", time: "2 min", accent: false },
    { step: "Final Wash", time: "5 min", accent: false },
    { step: "Photo-Flo", time: "30 sec", accent: false },
    { step: "Dry", time: "20 min", accent: false },
  ];
  return (
    <div className="grid grid-cols-4 gap-2">
      {steps.map((s) => (
        <div key={s.step} className="space-y-0.5">
          <p className="type-label text-[9px] text-muted-foreground uppercase tracking-wide truncate">
            {s.step}
          </p>
          <p
            className={`font-mono font-bold text-sm ${s.accent ? "text-accent" : "text-foreground"}`}
          >
            {s.time}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ChartPage() {
  const { data: entries, isLoading } = useFilmChart();
  const [search, setSearch] = useState("");

  const filtered = entries?.filter((e) =>
    e.filmBrand.toLowerCase().includes(search.toLowerCase().trim()),
  );

  const hasEntries = !isLoading && filtered && filtered.length > 0;
  const isEmpty = !isLoading && (!filtered || filtered.length === 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-accent/15 rounded border border-accent/30 shrink-0 mt-0.5">
          <FlaskConical className="w-5 h-5 text-accent" />
        </div>
        <div className="min-w-0">
          <h1 className="type-headline text-foreground">
            Film Development Chart
          </h1>
          <p className="type-caption mt-1">
            Kodak D-76 1:1 developer · 35mm film stocks · Full process times
          </p>
        </div>
      </div>

      {/* Temperature banner */}
      <div
        className="flex items-center gap-3 bg-accent/10 border border-accent/25 rounded px-4 py-3"
        data-ocid="temp-banner"
      >
        <Thermometer className="w-4 h-4 text-accent shrink-0" />
        <p className="type-body-sm text-muted-foreground">
          All times calibrated for{" "}
          <span className="font-semibold text-accent font-mono">
            68°F (20°C)
          </span>
          . Consult time-temperature charts for adjustments.
        </p>
      </div>

      {/* D-76 Mixing Ratios callout */}
      <div
        className="bg-card border border-accent/30 rounded-sm p-4 space-y-2"
        data-ocid="d76-mixing-callout"
      >
        <div className="flex items-center gap-2 mb-1">
          <Info className="w-4 h-4 text-accent shrink-0" />
          <p className="type-label text-accent">
            D-76 Mixing Ratios (1:1 Dilution)
          </p>
        </div>
        <p className="type-body-sm text-muted-foreground">
          Mix equal parts{" "}
          <span className="text-foreground font-semibold">68°F water</span> and{" "}
          <span className="text-foreground font-semibold">D-76 developer</span>.
          The amount depends on your tank size:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
          {[
            {
              tank: "8 oz tank",
              water: "4 oz water",
              d76: "4 oz D-76",
              note: "Most common",
            },
            {
              tank: "16 oz tank",
              water: "8 oz water",
              d76: "8 oz D-76",
              note: "",
            },
            {
              tank: "32 oz tank",
              water: "16 oz water",
              d76: "16 oz D-76",
              note: "",
            },
          ].map((row) => (
            <div
              key={row.tank}
              className="bg-muted/20 border border-border rounded px-3 py-2 text-sm"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="font-display font-bold text-foreground text-xs">
                  {row.tank}
                </span>
                {row.note && (
                  <Badge
                    variant="secondary"
                    className="text-[9px] py-0 px-1.5 h-4 leading-none"
                  >
                    {row.note}
                  </Badge>
                )}
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                {row.water} + {row.d76}
              </p>
            </div>
          ))}
        </div>
        <p className="type-caption text-muted-foreground pt-1">
          Adjust proportionally for other tank sizes. Always use 68°F water.
        </p>
      </div>

      {/* Process step legend */}
      <div className="bg-card border border-border rounded px-4 py-3">
        <p className="type-label mb-2.5">Process Order</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {PROCESS_LEGEND.map((step, i) => (
            <div key={step.label} className="flex items-center gap-1.5">
              <span className="w-5 h-5 flex items-center justify-center rounded-full bg-muted text-muted-foreground text-[10px] font-mono font-bold shrink-0">
                {i + 1}
              </span>
              <span className="type-body-sm font-medium text-foreground whitespace-nowrap">
                {step.label}
              </span>
              <Badge
                variant="secondary"
                className="text-[9px] py-0 px-1.5 h-4 leading-none"
              >
                {step.sub}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Chemical agitation guide */}
      <div
        className="bg-card border border-border rounded px-4 py-3 space-y-3"
        data-ocid="agitation-guide"
      >
        <p className="type-label">Chemical Guide &amp; Agitation</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CHEMICAL_GUIDE.map((step) => (
            <div
              key={step.key}
              className="bg-muted/20 border border-border rounded px-3 py-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-foreground text-sm">
                  {step.label}
                </span>
                <span className="font-mono font-bold text-accent text-sm whitespace-nowrap">
                  {step.time}
                </span>
              </div>
              <p className="type-caption text-muted-foreground leading-relaxed">
                {step.agitation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Search input */}
      <div className="relative" data-ocid="film-search">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Search film brand…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-card border-border focus:border-accent focus:ring-accent/20 font-body text-sm"
          aria-label="Search film brand"
        />
      </div>

      {/* Mobile card view */}
      <div className="md:hidden space-y-3" data-ocid="film-chart-mobile">
        {isLoading &&
          (["a", "b", "c", "d", "e"] as const).map((id) => (
            <Skeleton
              key={`skel-mobile-${id}`}
              className="h-48 w-full rounded"
            />
          ))}

        {hasEntries &&
          filtered!.map((entry) => (
            <div
              key={String(entry.id)}
              className="bg-card border border-border rounded-sm p-4 space-y-3 transition-colors hover:border-accent/40"
              data-ocid={`film-entry-${String(entry.id)}`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-bold text-foreground text-base leading-tight">
                  {entry.filmBrand}
                </h3>
                <Badge variant="outline" className="text-[10px] shrink-0">
                  35mm
                </Badge>
              </div>
              <FilmProcessRow
                devTime={String(entry.d76OneToOneTime)}
                label="D-76 1:1"
              />
            </div>
          ))}

        {isEmpty && (
          <div
            className="bg-card border border-border rounded px-4 py-12 text-center"
            data-ocid="film-chart-empty-mobile"
          >
            <FlaskConical className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
            {search ? (
              <>
                <p className="type-body text-muted-foreground">
                  No results for "{search}"
                </p>
                <p className="type-caption mt-1">
                  Try a different film brand name.
                </p>
              </>
            ) : (
              <>
                <p className="type-body text-muted-foreground">
                  No film entries yet.
                </p>
                <p className="type-caption mt-1">
                  An instructor can add entries in the Admin panel.
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Desktop table view */}
      <div
        className="hidden md:block rounded-sm border border-border overflow-x-auto"
        data-ocid="film-chart-table"
      >
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-card border-b border-border">
              <th
                scope="col"
                className="text-left px-4 py-3.5 font-display font-semibold text-foreground whitespace-nowrap sticky left-0 bg-card z-10"
              >
                Film Stock
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>PreSoak</span>
                  <span className="text-[10px] font-normal">Before Dev</span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-accent whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>D-76 1:1</span>
                  <span className="text-[10px] font-normal text-muted-foreground">
                    Developer
                  </span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>Fixer</span>
                  <span className="text-[10px] font-normal">5 min</span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>Wash</span>
                  <span className="text-[10px] font-normal">After Fixer</span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>Hypoclear</span>
                  <span className="text-[10px] font-normal">2 min</span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>Final Wash</span>
                  <span className="text-[10px] font-normal">After Hypo</span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>Photo-Flo</span>
                  <span className="text-[10px] font-normal">30 sec</span>
                </span>
              </th>
              <th
                scope="col"
                className="text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap"
              >
                <span className="flex flex-col items-center gap-0.5">
                  <span>Dry</span>
                  <span className="text-[10px] font-normal">Cabinet</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading &&
              (["a", "b", "c", "d", "e", "f", "g"] as const).map((id) => (
                <tr
                  key={`skel-row-${id}`}
                  className="border-b border-border/40"
                >
                  <td className="px-4 py-3 sticky left-0 bg-background">
                    <Skeleton className="h-4 w-32" />
                  </td>
                  {(["p", "d", "f", "w", "h", "fw", "pf", "dr"] as const).map(
                    (c) => (
                      <td key={c} className="px-3 py-3 text-center">
                        <Skeleton className="h-4 w-12 mx-auto" />
                      </td>
                    ),
                  )}
                </tr>
              ))}

            {hasEntries &&
              filtered!.map((entry, idx) => (
                <tr
                  key={String(entry.id)}
                  className={`border-b border-border/40 transition-colors hover:bg-accent/5 ${
                    idx % 2 === 1 ? "bg-muted/10" : ""
                  }`}
                  data-ocid={`film-row-${String(entry.id)}`}
                >
                  <td className="px-4 py-3 font-display font-semibold text-foreground sticky left-0 bg-inherit whitespace-nowrap">
                    {entry.filmBrand}
                  </td>
                  {/* PreSoak */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    30 sec
                  </td>
                  {/* Developer - D76 1:1 */}
                  <td className="px-3 py-3 text-center font-mono font-bold text-accent">
                    {entry.d76OneToOneTime}
                  </td>
                  {/* Fixer */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    5 min
                  </td>
                  {/* Wash */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    30 sec
                  </td>
                  {/* Hypoclear */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    2 min
                  </td>
                  {/* Final Wash */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    5 min
                  </td>
                  {/* Photo-Flo */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    30 sec
                  </td>
                  {/* Dry */}
                  <td className="px-3 py-3 text-center font-mono text-muted-foreground">
                    20 min
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {isEmpty && (
          <div className="px-4 py-14 text-center" data-ocid="film-chart-empty">
            <FlaskConical className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
            {search ? (
              <>
                <p className="type-body text-muted-foreground">
                  No results for "{search}"
                </p>
                <p className="type-caption mt-1">
                  Try a different film brand name.
                </p>
              </>
            ) : (
              <>
                <p className="type-body text-muted-foreground">
                  No film entries yet.
                </p>
                <p className="type-caption mt-1">
                  An instructor can add entries in the Admin panel.
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
