import { c as createLucideIcon, j as jsxRuntimeExports, S as Slot, a as cn, b as cva, r as reactExports, F as FlaskConical, d as Skeleton } from "./index-XRWArn71.js";
import { u as useFilmChart, I as Input } from "./useFilmChart-CdWDOwvs.js";
import "./useMutation-CjkA6aQR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode);
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
const PROCESS_LEGEND = [
  { label: "PreSoak", sub: "Before Developer" },
  { label: "Developer", sub: "D-76 1:1" },
  { label: "Fixer", sub: "5 min" },
  { label: "Wash", sub: "After Fixer" },
  { label: "Hypoclear", sub: "2 min" },
  { label: "Final Wash", sub: "After Hypoclear" },
  { label: "Photo-Flo", sub: "30 sec" },
  { label: "Dry", sub: "20 min" }
];
const CHEMICAL_GUIDE = [
  {
    key: "presoak",
    label: "PreSoak",
    time: "30 sec",
    agitation: "Fill and empty the tank with water for a total of 30 seconds"
  },
  {
    key: "fixer",
    label: "Fixer",
    time: "5 min",
    agitation: "Agitate for the first 1 minute, then 10 seconds every minute after"
  },
  {
    key: "wash",
    label: "Wash",
    time: "30 sec",
    agitation: "Fill and empty the tank with water for a total of 30 seconds"
  },
  {
    key: "hypoclear",
    label: "Hypoclear",
    time: "2 min",
    agitation: "Agitate the entire time"
  },
  {
    key: "finalwash",
    label: "Final Wash",
    time: "5 min",
    agitation: "Cylinder wash"
  },
  {
    key: "photoflo",
    label: "Photo-Flo",
    time: "30 sec",
    agitation: "No agitation"
  },
  {
    key: "dry",
    label: "Dry",
    time: "20 min",
    agitation: "Hang film to dry in cabinet for 20 minutes"
  }
];
function FilmProcessRow({
  devTime,
  label
}) {
  const steps = [
    { step: "PreSoak", time: "30 sec", accent: false },
    { step: label, time: devTime, accent: true },
    { step: "Fixer", time: "5 min", accent: false },
    { step: "Wash", time: "30 sec", accent: false },
    { step: "Hypoclear", time: "2 min", accent: false },
    { step: "Final Wash", time: "5 min", accent: false },
    { step: "Photo-Flo", time: "30 sec", accent: false },
    { step: "Dry", time: "20 min", accent: false }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: steps.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-label text-[9px] text-muted-foreground uppercase tracking-wide truncate", children: s.step }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: `font-mono font-bold text-sm ${s.accent ? "text-accent" : "text-foreground"}`,
        children: s.time
      }
    )
  ] }, s.step)) });
}
function ChartPage() {
  const { data: entries, isLoading } = useFilmChart();
  const [search, setSearch] = reactExports.useState("");
  const filtered = entries == null ? void 0 : entries.filter(
    (e) => e.filmBrand.toLowerCase().includes(search.toLowerCase().trim())
  );
  const hasEntries = !isLoading && filtered && filtered.length > 0;
  const isEmpty = !isLoading && (!filtered || filtered.length === 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-accent/15 rounded border border-accent/30 shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-5 h-5 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "type-headline text-foreground", children: "Film Development Chart" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-1", children: "Kodak D-76 1:1 developer · 35mm film stocks · Full process times" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 bg-accent/10 border border-accent/25 rounded px-4 py-3",
        "data-ocid": "temp-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Thermometer, { className: "w-4 h-4 text-accent shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "type-body-sm text-muted-foreground", children: [
            "All times calibrated for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent font-mono", children: "68°F (20°C)" }),
            ". Consult time-temperature charts for adjustments."
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-accent/30 rounded-sm p-4 space-y-2",
        "data-ocid": "d76-mixing-callout",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-label text-accent", children: "D-76 Mixing Ratios (1:1 Dilution)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "type-body-sm text-muted-foreground", children: [
            "Mix equal parts",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "68°F water" }),
            " and",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "D-76 developer" }),
            ". The amount depends on your tank size:"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2", children: [
            {
              tank: "8 oz tank",
              water: "4 oz water",
              d76: "4 oz D-76",
              note: "Most common"
            },
            {
              tank: "16 oz tank",
              water: "8 oz water",
              d76: "8 oz D-76",
              note: ""
            },
            {
              tank: "32 oz tank",
              water: "16 oz water",
              d76: "16 oz D-76",
              note: ""
            }
          ].map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-muted/20 border border-border rounded px-3 py-2 text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-xs", children: row.tank }),
                  row.note && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "text-[9px] py-0 px-1.5 h-4 leading-none",
                      children: row.note
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground", children: [
                  row.water,
                  " + ",
                  row.d76
                ] })
              ]
            },
            row.tank
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption text-muted-foreground pt-1", children: "Adjust proportionally for other tank sizes. Always use 68°F water." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-label mb-2.5", children: "Process Order" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-x-4 gap-y-2", children: PROCESS_LEGEND.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 flex items-center justify-center rounded-full bg-muted text-muted-foreground text-[10px] font-mono font-bold shrink-0", children: i + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "type-body-sm font-medium text-foreground whitespace-nowrap", children: step.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "text-[9px] py-0 px-1.5 h-4 leading-none",
            children: step.sub
          }
        )
      ] }, step.label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded px-4 py-3 space-y-3",
        "data-ocid": "agitation-guide",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-label", children: "Chemical Guide & Agitation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: CHEMICAL_GUIDE.map((step) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-muted/20 border border-border rounded px-3 py-3 space-y-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: step.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-accent text-sm whitespace-nowrap", children: step.time })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption text-muted-foreground leading-relaxed", children: step.agitation })
              ]
            },
            step.key
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "film-search", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "search",
          placeholder: "Search film brand…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-9 bg-card border-border focus:border-accent focus:ring-accent/20 font-body text-sm",
          "aria-label": "Search film brand"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden space-y-3", "data-ocid": "film-chart-mobile", children: [
      isLoading && ["a", "b", "c", "d", "e"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Skeleton,
        {
          className: "h-48 w-full rounded"
        },
        `skel-mobile-${id}`
      )),
      hasEntries && filtered.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-sm p-4 space-y-3 transition-colors hover:border-accent/40",
          "data-ocid": `film-entry-${String(entry.id)}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base leading-tight", children: entry.filmBrand }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[10px] shrink-0", children: "35mm" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilmProcessRow,
              {
                devTime: String(entry.d76OneToOneTime),
                label: "D-76 1:1"
              }
            )
          ]
        },
        String(entry.id)
      )),
      isEmpty && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded px-4 py-12 text-center",
          "data-ocid": "film-chart-empty-mobile",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" }),
            search ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "type-body text-muted-foreground", children: [
                'No results for "',
                search,
                '"'
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-1", children: "Try a different film brand name." })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body text-muted-foreground", children: "No film entries yet." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-1", children: "An instructor can add entries in the Admin panel." })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "hidden md:block rounded-sm border border-border overflow-x-auto",
        "data-ocid": "film-chart-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-card border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-left px-4 py-3.5 font-display font-semibold text-foreground whitespace-nowrap sticky left-0 bg-card z-10",
                  children: "Film Stock"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "PreSoak" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "Before Dev" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-accent whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "D-76 1:1" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal text-muted-foreground", children: "Developer" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Fixer" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "5 min" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Wash" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "After Fixer" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Hypoclear" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "2 min" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Final Wash" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "After Hypo" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Photo-Flo" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "30 sec" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-center px-3 py-3.5 font-display font-semibold text-muted-foreground whitespace-nowrap",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Dry" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal", children: "Cabinet" })
                  ] })
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              isLoading && ["a", "b", "c", "d", "e", "f", "g"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/40",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 sticky left-0 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }) }),
                    ["p", "d", "f", "w", "h", "fw", "pf", "dr"].map(
                      (c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 mx-auto" }) }, c)
                    )
                  ]
                },
                `skel-row-${id}`
              )),
              hasEntries && filtered.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: `border-b border-border/40 transition-colors hover:bg-accent/5 ${idx % 2 === 1 ? "bg-muted/10" : ""}`,
                  "data-ocid": `film-row-${String(entry.id)}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-display font-semibold text-foreground sticky left-0 bg-inherit whitespace-nowrap", children: entry.filmBrand }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "30 sec" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono font-bold text-accent", children: entry.d76OneToOneTime }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "5 min" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "30 sec" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "2 min" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "5 min" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "30 sec" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center font-mono text-muted-foreground", children: "20 min" })
                  ]
                },
                String(entry.id)
              ))
            ] })
          ] }),
          isEmpty && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-14 text-center", "data-ocid": "film-chart-empty", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" }),
            search ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "type-body text-muted-foreground", children: [
                'No results for "',
                search,
                '"'
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-1", children: "Try a different film brand name." })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body text-muted-foreground", children: "No film entries yet." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-1", children: "An instructor can add entries in the Admin panel." })
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  ChartPage as default
};
