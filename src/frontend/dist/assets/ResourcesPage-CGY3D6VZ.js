import { c as createLucideIcon, j as jsxRuntimeExports, d as Skeleton, E as ExternalLink } from "./index-XRWArn71.js";
import { u as useResourceLinks } from "./useResourceLinks-CPyJFpAv.js";
import "./useMutation-CjkA6aQR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7", key: "10o201" }],
  ["path", { d: "M15 7h2a5 5 0 0 1 4 8", key: "1d3206" }],
  ["line", { x1: "8", x2: "12", y1: "12", y2: "12", key: "rvw6j4" }],
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
];
const Link2Off = createLucideIcon("link-2-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
const LIGHT_METER_APPS = [
  {
    name: "Light Meter Ultra",
    ios: "https://apps.apple.com/us/app/light-meter-ultra/id1558108173",
    android: null
  },
  {
    name: "myLightMeter PRO",
    ios: "https://apps.apple.com/us/app/mylightmeter-pro/id583922375",
    android: "https://play.google.com/store/apps/details?id=com.dq.fotometroNa"
  },
  {
    name: "Photo Light & Exposure Meter",
    ios: "https://apps.apple.com/us/app/photo-light-exposure-meter/id1297903210",
    android: null
  },
  {
    name: "Lightme",
    ios: "https://apps.apple.com/us/app/lightme-lightmeter/id1509033790",
    android: "https://play.google.com/store/apps/details?id=com.lightme.lightmeter"
  }
];
const RETAILERS = [
  {
    name: "B&H Photo",
    desc: "Film, chemistry, cameras & darkroom gear",
    url: "https://www.bhphotovideo.com/c/browse/Photography/ci/989/N/4294538916"
  },
  {
    name: "FreeStyle Photo",
    desc: "Specialty film and darkroom supplies",
    url: "https://www.freestylephoto.com/"
  },
  {
    name: "Mike's Camera",
    desc: "Local camera shop with film stock",
    url: "https://mikescamera.com/"
  },
  {
    name: "PhotoSource",
    desc: "Photography supplies and equipment",
    url: "https://photosource.biz/"
  },
  {
    name: "Adorama",
    desc: "Wide selection of photo gear and film",
    url: "https://www.adorama.com/"
  },
  {
    name: "KEH Camera",
    desc: "Used cameras and lenses at great prices",
    url: "https://www.keh.com/"
  },
  {
    name: "DigitalTruth Photo",
    desc: "A great hub for film charts, guides, and online shopping — especially for film brands not shown in this app.",
    url: "https://www.digitaltruth.com/"
  }
];
function ResourcesPage() {
  const { data: links, isLoading } = useResourceLinks();
  const resources = [
    {
      key: "contract",
      label: "Student Contract",
      subtitle: "Sign your student contract",
      description: "All students must complete and sign the lab safety contract before accessing darkroom equipment and facilities.",
      icon: ClipboardList,
      url: links == null ? void 0 : links.microsoftFormsUrl,
      cta: "Open Contract Form"
    },
    {
      key: "checkout",
      label: "Equipment Checkout",
      subtitle: "Reserve equipment via Cheqroom",
      description: "Book cameras, enlargers, and other darkroom equipment through Cheqroom before your next session.",
      icon: Camera,
      url: links == null ? void 0 : links.cheqroomUrl,
      cta: "Open Cheqroom"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border pb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/15 border border-accent/30 rounded p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link2Off, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "type-headline", children: "Resources" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body text-muted-foreground max-w-xl", children: "Required forms and external tools for darkroom students. Complete the safety contract before your first session, and use Cheqroom to reserve equipment in advance." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-5",
        "data-ocid": "resources-grid",
        children: resources.map(
          ({ key, label, subtitle, description, icon: Icon, url, cta }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded flex flex-col overflow-hidden",
              "data-ocid": `resource-card-${key}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full bg-accent/60" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 p-6 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/10 border border-accent/25 rounded-lg p-3 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-accent" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground leading-tight", children: label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-0.5", children: subtitle })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body-sm text-muted-foreground flex-1", children: description }),
                  isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Skeleton,
                    {
                      className: "h-12 w-full rounded",
                      "data-ocid": `resource-loading-${key}`
                    }
                  ) : url ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "flex items-center justify-center gap-2 w-full py-3 px-4 rounded bg-accent text-accent-foreground font-semibold text-sm uppercase tracking-wide transition-smooth hover:bg-accent/80 active:scale-[0.98] min-h-[48px]",
                      "data-ocid": `resource-link-${key}`,
                      children: [
                        cta,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" })
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-center gap-2 w-full py-3 px-4 rounded border border-dashed border-border bg-muted/20 text-muted-foreground text-sm min-h-[48px] cursor-not-allowed select-none",
                      "data-ocid": `resource-unset-${key}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Link2Off, { className: "w-4 h-4 shrink-0" }),
                        "Link not configured yet"
                      ]
                    }
                  )
                ] })
              ]
            },
            key
          )
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "light-meter-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/15 border border-accent/30 rounded p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground", children: "Photo Light Meter Apps" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body-sm text-muted-foreground mb-4", children: "Helpful apps for metering light before shooting film. Tap the platform badge to open directly in the App Store or Google Play." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: LIGHT_METER_APPS.map((app) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded px-4 py-3 space-y-2.5",
          "data-ocid": `light-meter-${app.name.toLowerCase().replace(/[\s&]+/g, "-")}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold font-display text-foreground text-sm", children: app.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
              app.ios && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: app.ios,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-muted/40 border border-border text-xs font-medium text-foreground hover:bg-accent/10 hover:border-accent/40 hover:text-accent transition-colors",
                  "aria-label": `${app.name} on iOS App Store`,
                  "data-ocid": `light-meter-ios-${app.name.toLowerCase().replace(/[\s&]+/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "svg",
                      {
                        viewBox: "0 0 24 24",
                        className: "w-3.5 h-3.5 fill-current shrink-0",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" })
                      }
                    ),
                    "iOS"
                  ]
                }
              ),
              app.android ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: app.android,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-muted/40 border border-border text-xs font-medium text-foreground hover:bg-accent/10 hover:border-accent/40 hover:text-accent transition-colors",
                  "aria-label": `${app.name} on Google Play`,
                  "data-ocid": `light-meter-android-${app.name.toLowerCase().replace(/[\s&]+/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "svg",
                      {
                        viewBox: "0 0 24 24",
                        className: "w-3.5 h-3.5 fill-current shrink-0",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.18 23.76c.3.17.64.22.98.15l.11-.06L13 15.1l-2.97-2.97-6.85 11.63zm16.65-13.23l-2.27-1.3-3.22 3.22 3.22 3.23 2.29-1.31c.65-.38.65-1.46-.02-1.84zM2.05 1.09c-.17.23-.27.52-.27.88V22.03c0 .36.1.65.28.87L13 13.03 2.05 1.09zm11.36 11l3.22-3.22-8.81-5.08c-.19-.11-.39-.17-.58-.18L13.41 12.09z" })
                      }
                    ),
                    "Android"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-muted/20 border border-border/50 text-xs text-muted-foreground/60 select-none cursor-default", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    className: "w-3.5 h-3.5 fill-current shrink-0 opacity-40",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.18 23.76c.3.17.64.22.98.15l.11-.06L13 15.1l-2.97-2.97-6.85 11.63zm16.65-13.23l-2.27-1.3-3.22 3.22 3.22 3.23 2.29-1.31c.65-.38.65-1.46-.02-1.84zM2.05 1.09c-.17.23-.27.52-.27.88V22.03c0 .36.1.65.28.87L13 13.03 2.05 1.09zm11.36 11l3.22-3.22-8.81-5.08c-.19-.11-.39-.17-.58-.18L13.41 12.09z" })
                  }
                ),
                "Android N/A"
              ] })
            ] })
          ]
        },
        app.name
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "retailers-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/15 border border-accent/30 rounded p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground", children: "Where to Buy Film & Darkroom Supplies" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body-sm text-muted-foreground mb-4", children: "Trusted retailers for film, chemistry, and darkroom equipment." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: RETAILERS.map((retailer) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: retailer.url,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "bg-card border border-border rounded px-4 py-3 flex items-start justify-between gap-3 transition-colors hover:border-accent/40 hover:bg-accent/5 group",
          "data-ocid": `retailer-${retailer.name.toLowerCase().replace(/[\s&]+/g, "-")}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold font-display text-foreground text-sm group-hover:text-accent transition-colors truncate", children: retailer.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-0.5 line-clamp-2", children: retailer.desc })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-0.5 opacity-50 group-hover:opacity-100 group-hover:text-accent transition-all" })
          ]
        },
        retailer.name
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/20 border border-border/60 rounded p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-label mb-1", children: "Need Help?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body-sm text-muted-foreground", children: "Contact your instructor if any links are broken or unavailable. Links are configured in the Admin panel by instructors." })
    ] })
  ] });
}
export {
  ResourcesPage as default
};
