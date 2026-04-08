import { c as createLucideIcon, j as jsxRuntimeExports, B as BookOpen } from "./index-XRWArn71.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const BUILTIN_GUIDES = [
  {
    id: "film_processing_poster",
    title: "Film Processing Poster",
    description: "Step-by-step film processing reference poster for the darkroom.",
    filename: "film_processing_poster.pdf",
    url: "/assets/film_processing_poster.pdf"
  },
  {
    id: "film_developing_chart",
    title: "Film Developing Chart",
    description: "Development times and dilution chart for common film stocks.",
    filename: "film_developing_chart.pdf",
    url: "/assets/film_developing_chart.pdf"
  },
  {
    id: "student_guide_to_enlarger_setup",
    title: "Student Guide to Enlarger Setup",
    description: "Instructions for setting up and using the darkroom enlarger.",
    filename: "student_guide_to_enlarger_setup.pdf",
    url: "/assets/student_guide_to_enlarger_setup.pdf"
  },
  {
    id: "student_guide_to_lighting_kit",
    title: "Student Guide to Lighting Kit with Umbrella",
    description: "How to set up and use the studio lighting kit with umbrella diffuser.",
    filename: "student_guide_to_lighting_kit_with_umbrella.pdf",
    url: "/assets/student_guide_to_lighting_kit_with_umbrella.pdf"
  },
  {
    id: "guide_to_film_scanning",
    title: "Guide to Film Scanning",
    description: "Step-by-step guide for scanning your developed film.",
    filename: "guide_to_film_scanning.pdf",
    url: "/assets/guide_to_film_scanning.pdf"
  },
  {
    id: "student_guide_to_paper",
    title: "Student Guide to Paper",
    description: "Guide to working with photographic paper in the darkroom.",
    filename: "student_guide_to_paper.pdf",
    url: "/assets/student_guide_to_paper.pdf"
  },
  {
    id: "cheqroom_student_guide",
    title: "Cheqroom Student Guide: Borrowing Photo Lab Equipment",
    description: "How to check out photo lab equipment using Cheqroom.",
    filename: "cheqroom_student_guide_borrowing_photo_lab_equipment.pdf",
    url: "/assets/cheqroom_student_guide_borrowing_photo_lab_equipment.pdf"
  }
];
function GuidesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border pb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/15 rounded p-1.5 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "type-headline tracking-tight", children: "Guides" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-body-sm text-muted-foreground ml-10", children: "Reference materials for darkroom technique and procedure. Click to view in your browser or download a local copy." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "builtin-guides-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-accent shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "type-label text-foreground", children: "Lab Tech Guides/Tips" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
          "data-ocid": "builtin-guides-grid",
          children: BUILTIN_GUIDES.map((guide) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-accent/20 rounded p-4 flex flex-col gap-4 hover:border-accent/40 transition-smooth group",
              "data-ocid": `builtin-guide-card-${guide.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/10 group-hover:bg-accent/20 rounded p-2 shrink-0 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug break-words", children: guide.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "type-caption mt-1 line-clamp-2 text-muted-foreground", children: guide.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "type-caption text-muted-foreground/50 truncate max-w-[180px] block mt-1", children: guide.filename })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: guide.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "flex-1 flex items-center justify-center gap-1.5 text-xs py-2 px-3 rounded border border-border hover:border-accent/50 hover:text-accent font-medium transition-smooth bg-transparent text-foreground",
                      "data-ocid": `builtin-guide-view-${guide.id}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5 shrink-0" }),
                        "View PDF"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: guide.url,
                      download: guide.filename,
                      className: "flex-1 flex items-center justify-center gap-1.5 text-xs py-2 px-3 rounded bg-accent text-accent-foreground hover:bg-accent/80 font-semibold transition-smooth",
                      "data-ocid": `builtin-guide-download-${guide.id}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5 shrink-0" }),
                        "Download"
                      ]
                    }
                  )
                ] })
              ]
            },
            guide.id
          ))
        }
      )
    ] })
  ] });
}
export {
  GuidesPage as default
};
