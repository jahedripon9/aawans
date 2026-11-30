export const popularCasesContent = {
  eyebrow: "Popular Cases",
  title: "Some Popular Cases",
  introduction:
    "No verified or authorized case information has been supplied. The cards below are clearly marked draft placeholders and are not real legal cases.",
  publicationStatus: "draft",
  approvalNote:
    "All case content is draft pending lawyer approval and explicit authorization for public disclosure. No real case, client identity, court, case number, date, outcome, verdict, settlement amount, or legal achievement is claimed.",
  confidentialityNote:
    "Case details are omitted unless they are verified, authorized for publication, and appropriately anonymized where confidentiality applies.",
  draftNotice: "Draft placeholder — not a real case.",
  cta: null,
  ctaNote:
    "No section CTA is rendered because no valid case-detail destination exists and the current #contact link is a documented placeholder.",
  imageAssetStatus:
    "No approved case-related local image exists in public/assets/images/cases; cards render a token-based visual placeholder until an authorized asset is supplied.",
  labels: {
    caseType: "Case type",
    court: "Court",
    year: "Year",
    caseStatus: "Case status",
    outcome: "Approved outcome",
    pending: "Pending verified details",
    emptySlotTitle: "Case slot pending approval",
    emptySlotDescription:
      "Reserved for an approved, anonymized case. No case is claimed.",
  },
  cases: [
    {
      id: "pending-approval",
      status: "draft",
      isPlaceholder: true,
      category: "Category pending approval",
      title: "Case details pending approval",
      description:
        "Draft placeholder only. Replace this card with approved, anonymized public case information before publication.",
      caseType: "Pending verified details",
      image: null,
      imageAlt: "Placeholder case visual awaiting an approved local asset",
      imagePosition: "center",
      placeholderLabel: "Case visual placeholder",
    },
  ],
}
