export const attorneyProfilesContent = {
  eyebrow: "Attorneys",
  title: "Meet Our Attorney",
  introduction:
    "No verified attorney names, bios, qualifications, portraits, or contact links have been supplied. The profile below is a clearly marked draft placeholder and is not a real attorney.",
  publicationStatus: "draft",
  approvalNote:
    "All attorney profile content is draft pending lawyer approval. No name, qualification, Bar Council membership, court appointment, experience figure, award, ranking, specialization, social profile, email address, or phone number is claimed.",
  draftNotice: "Draft placeholder — not a real attorney.",
  cta: {
    label: "Contact us",
    href: "#contact",
    note: "Links to the existing footer contact placeholder; no contact details are claimed.",
  },
  ctaNote:
    "The section CTA links only to the existing #contact footer placeholder and does not claim a verified contact destination.",
  imageAssetStatus:
    "No approved local portrait exists in public/assets/images/attorneys; profiles render a token-based placeholder until a real asset is supplied.",
  labels: {
    expertise: "Practice focus",
    qualifications: "Verified qualifications",
    pending: "Pending verified details",
    noneSupplied: "None supplied",
  },
  profiles: [
    {
      id: "pending-approval",
      status: "draft",
      isPlaceholder: true,
      name: "Attorney details pending approval",
      designation: "Designation pending verification",
      biography:
        "Draft placeholder only. Replace this card with an approved attorney name, short biography, and verified professional details before publication.",
      expertise: [],
      qualifications: [],
      links: [],
      visual: {
        image: null,
        alt: "Placeholder attorney portrait panel awaiting an approved local portrait",
        imagePosition: "center",
        placeholderLabel: "Portrait placeholder",
      },
    },
  ],
}
