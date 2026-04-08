import { BookOpen, Download, Eye, FileText } from "lucide-react";

// Static built-in PDF guides bundled with the app
const BUILTIN_GUIDES = [
  {
    id: "film_processing_poster",
    title: "Film Processing Poster",
    description:
      "Step-by-step film processing reference poster for the darkroom.",
    filename: "film_processing_poster.pdf",
    url: "/assets/film_processing_poster.pdf",
  },
  {
    id: "film_developing_chart",
    title: "Film Developing Chart",
    description: "Development times and dilution chart for common film stocks.",
    filename: "film_developing_chart.pdf",
    url: "/assets/film_developing_chart.pdf",
  },
  {
    id: "student_guide_to_enlarger_setup",
    title: "Student Guide to Enlarger Setup",
    description: "Instructions for setting up and using the darkroom enlarger.",
    filename: "student_guide_to_enlarger_setup.pdf",
    url: "/assets/student_guide_to_enlarger_setup.pdf",
  },
  {
    id: "student_guide_to_lighting_kit",
    title: "Student Guide to Lighting Kit with Umbrella",
    description:
      "How to set up and use the studio lighting kit with umbrella diffuser.",
    filename: "student_guide_to_lighting_kit_with_umbrella.pdf",
    url: "/assets/student_guide_to_lighting_kit_with_umbrella.pdf",
  },
  {
    id: "guide_to_film_scanning",
    title: "Guide to Film Scanning",
    description: "Step-by-step guide for scanning your developed film.",
    filename: "guide_to_film_scanning.pdf",
    url: "/assets/guide_to_film_scanning.pdf",
  },
  {
    id: "student_guide_to_paper",
    title: "Student Guide to Paper",
    description: "Guide to working with photographic paper in the darkroom.",
    filename: "student_guide_to_paper.pdf",
    url: "/assets/student_guide_to_paper.pdf",
  },
  {
    id: "cheqroom_student_guide",
    title: "Cheqroom Student Guide: Borrowing Photo Lab Equipment",
    description: "How to check out photo lab equipment using Cheqroom.",
    filename: "cheqroom_student_guide_borrowing_photo_lab_equipment.pdf",
    url: "/assets/cheqroom_student_guide_borrowing_photo_lab_equipment.pdf",
  },
];

export default function GuidesPage() {
  return (
    <div className="space-y-8">
      {/* Section header */}
      <div className="border-b border-border pb-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-accent/15 rounded p-1.5 shrink-0">
            <BookOpen className="w-5 h-5 text-accent" />
          </div>
          <h1 className="type-headline tracking-tight">Guides</h1>
        </div>
        <p className="type-body-sm text-muted-foreground ml-10">
          Reference materials for darkroom technique and procedure. Click to
          view in your browser or download a local copy.
        </p>
      </div>

      {/* Lab Tech Guides/Tips */}
      <section data-ocid="builtin-guides-section">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-accent shrink-0" />
          <h2 className="type-label text-foreground">Lab Tech Guides/Tips</h2>
        </div>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          data-ocid="builtin-guides-grid"
        >
          {BUILTIN_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="bg-card border border-accent/20 rounded p-4 flex flex-col gap-4 hover:border-accent/40 transition-smooth group"
              data-ocid={`builtin-guide-card-${guide.id}`}
            >
              {/* Header row */}
              <div className="flex items-start gap-3">
                <div className="bg-accent/10 group-hover:bg-accent/20 rounded p-2 shrink-0 transition-smooth">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-semibold text-foreground text-sm leading-snug break-words">
                    {guide.title}
                  </h3>
                  <p className="type-caption mt-1 line-clamp-2 text-muted-foreground">
                    {guide.description}
                  </p>
                  <span className="type-caption text-muted-foreground/50 truncate max-w-[180px] block mt-1">
                    {guide.filename}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <a
                  href={guide.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 px-3 rounded border border-border hover:border-accent/50 hover:text-accent font-medium transition-smooth bg-transparent text-foreground"
                  data-ocid={`builtin-guide-view-${guide.id}`}
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  View PDF
                </a>
                <a
                  href={guide.url}
                  download={guide.filename}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 px-3 rounded bg-accent text-accent-foreground hover:bg-accent/80 font-semibold transition-smooth"
                  data-ocid={`builtin-guide-download-${guide.id}`}
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
