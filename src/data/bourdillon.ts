/**
 * Bourdillon project content — single source of truth.
 *
 * EDITING GUIDE (no code deployment needed for copy changes):
 * - Update `status`, `progress`, `faqs`, and `proofPoints` below.
 * - Every proof point carries an `approval` status. Only items marked
 *   "approved" are rendered on the public site.
 * - Do NOT publish partner names, logos, prices, dates, or construction
 *   claims here unless they have written approval.
 */

export type ProofApproval = "draft" | "pending" | "approved" | "expired";

export type FeatureStatus = "proposed" | "planned" | "under-construction" | "completed";

export interface ProgressUpdate {
  /** Display date, e.g. "September 2026" */
  date: string;
  milestone: string;
  detail: string;
  /** Optional image path under /public, e.g. "/images/townhouse-ibj-render.webp" */
  image?: string;
  /** Label for the image, e.g. "Site photo" or "Illustrative render" */
  imageLabel?: string;
}

export interface ProofPoint {
  category: "authority" | "execution" | "people" | "capability" | "place" | "confidence";
  title: string;
  body: string;
  approval: ProofApproval;
}

export interface ProjectFaq {
  question: string;
  answer: string;
}

export interface ProjectFeature {
  label: string;
  status: FeatureStatus;
  detail?: string;
}

export const bourdillon = {
  name: "The Town House",
  slug: "bourdillon",
  url: "/developments/bourdillon",
  location: "Bourdillon, Ikoyi",
  city: "Lagos, Nigeria",
  positioning:
    "A private compound of 12 six-floor homes on Bourdillon Road, Ikoyi — designed, built and managed by one accountable team.",
  /** Approved current status. Keep this accurate — it is shown publicly. */
  status: "First floor complete, second floor underway",
  statusLabel: "Current status",
  heroImage: "/images/townhouse-ibj-render-aerial.webp",
  /** Required whenever the hero image is not a photograph of completed work. */
  heroImageLabel: "Concept render — proposed design, subject to approval",
  heroImageAlt:
    "Illustrative aerial render of the proposed Bourdillon homes, Ikoyi",

  /** "What is happening now" — latest first. */
  progress: [
    {
      date: "14 May 2026",
      milestone: "Piling works underway",
      detail:
        "Bored piling for the foundation is in progress on site — the CFA rig is drilling and casing each pile before concrete placement. This stage establishes the structural base for the compound and is verified by the project engineer before superstructure works begin.",
      image: "/images/bourdillon/site-piling-03.jpg",
      imageLabel: "Site photo — piling works",
    },
  ] as ProgressUpdate[],

  /** Raw site documentation shown in the progress section. */
  siteMedia: {
    clips: [
      { src: "/videos/site-piling.mp4", label: "Piling rig in operation" },
      { src: "/videos/site-concrete-pour.mp4", label: "Concrete pour" },
      { src: "/videos/site-walksite.mp4", label: "Site walkthrough" },
    ],
    photos: [
      { src: "/images/bourdillon/site-piling-01.jpg", label: "Site photo — piling rig" },
      { src: "/images/bourdillon/site-piling-02.jpg", label: "Site photo — drilling" },
      { src: "/images/bourdillon/site-piling-04.jpg", label: "Site photo — auger detail" },
      { src: "/images/bourdillon/detail-rebar.jpg", label: "Site photo — reinforcement" },
    ],
  },

  /** "What is being created" — approved information only. */
  vision: {
    designIntent:
      "A contemporary compound of 12 six-floor homes, planned for privacy, natural light, efficient vertical living and long-term manageability.",
    features: [
      { label: "12-home private compound, Bourdillon Road", status: "under-construction" },
      { label: "Lift access across all floors", status: "planned" },
      { label: "Private pool and wellness facilities", status: "proposed" },
      { label: "Cinema and family lounge", status: "proposed" },
      { label: "Staff and service quarters", status: "planned" },
      { label: "Kreebz facility management on completion", status: "planned" },
    ] as ProjectFeature[],
    rationale:
      "Bourdillon Road sits within Ikoyi's established residential grid — a low-density, tree-lined neighbourhood with controlled access and proximity to Ikoyi Club, the Lagoon, and Victoria Island's commercial district.",
  },

  /**
   * Proof library — only `approval: "approved"` items render publicly.
   * Add a source/owner note in the internal fact sheet for each item.
   */
  proofPoints: [
    {
      category: "authority",
      title: "Official marketing & facility management mandate",
      body: "Kreebz Ltd is the appointed marketing and facility-management company for this development.",
      approval: "approved",
    },
    {
      category: "execution",
      title: "Dated construction milestones",
      body: "Foundation-stage progress is documented with dated site updates, verified by the project representative before publication.",
      approval: "approved",
    },
    {
      category: "capability",
      title: "End-to-end operating capability",
      body: "Kreebz provides facility operations, resident care, and a vetted contractor network — the same team that markets the homes manages the compound after handover.",
      approval: "approved",
    },
    {
      category: "confidence",
      title: "One-business-day response standard",
      body: "Every enquiry is reviewed by a principal and answered within one business day.",
      approval: "approved",
    },
  ] as ProofPoint[],

  locationFacts: [
    "Bourdillon Road, Ikoyi — an established residential district of Lagos",
    "Controlled-access neighbourhood with low-density housing",
    "Minutes from Ikoyi Club 1938 and the Lekki–Ikoyi Link Bridge",
    "Direct access to Victoria Island and Lagos Island business districts",
  ],

  faqs: [
    {
      question: "What is the current construction stage?",
      answer:
        "Construction is underway and each milestone is verified by the project team before it is published. The current stage is shown at the top of this page and updated as work progresses.",
    },
    {
      question: "What is the expected completion timeline?",
      answer:
        "A confirmed completion date will be published once the construction programme is approved. Register your interest to receive dated progress updates.",
    },
    {
      question: "What is the residence configuration?",
      answer:
        "Bourdillon is planned as a compound of 12 homes. Each home is arranged across six floors with lift access, staff/service provision and dedicated leisure spaces. Final configuration is subject to approved drawings.",
    },
    {
      question: "What amenities are planned?",
      answer:
        "Proposed amenities include a private pool, cinema, family lounge, and wellness facilities. Items marked 'proposed' are not yet built and remain subject to approval.",
    },
    {
      question: "Is pricing available?",
      answer:
        "Pricing is released to qualified enquirers during a private consultation. Request the project information to begin that conversation.",
    },
    {
      question: "What is the reservation process?",
      answer:
        "After a private consultation, qualified buyers receive the approved documentation and reservation terms directly from a Kreebz principal.",
    },
    {
      question: "Who manages the property after completion?",
      answer:
        "Kreebz Ltd provides facility management, resident care, and contractor coordination for the completed compound.",
    },
    {
      question: "How do I arrange a private consultation or viewing?",
      answer:
        "Use the enquiry form on this page and select 'Arrange a private consultation'. A principal will respond within one business day.",
    },
    {
      question: "Which details are proposed and which are completed?",
      answer:
        "Every feature on this page is labelled Proposed, Planned, Under construction, or Completed. Renders are marked 'Illustrative render' and are subject to approval.",
    },
  ] as ProjectFaq[],

  /** Primary conversion block copy */
  cta: {
    heading: "Get the Bourdillon brochure",
    subheading:
      "We'll send the approved brochure and can set up a call or a site visit — whatever's easier.",
  },
};

/** Only approved proof points are safe to render publicly. */
export function getApprovedProofPoints(): ProofPoint[] {
  return bourdillon.proofPoints.filter((p) => p.approval === "approved");
}
