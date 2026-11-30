export const testimonialsContent = {
  eyebrow: "Client perspectives",
  title: "Client feedback, shown only when verified.",
  introduction:
    "No verified or authorized client testimonial has been supplied. The card below is a clearly marked draft placeholder and is not real client feedback.",
  ariaLabel: "Client testimonials carousel",
  publicationStatus: "draft",
  approvalNote:
    "All testimonial content is draft pending lawyer review and explicit client permission for publication. No client name, role, location, image, quote, rating, case outcome, or confidential detail is claimed.",
  confidentialityNote:
    "Client feedback is omitted unless verified, authorized for publication, and appropriately anonymized where confidentiality applies.",
  draftNotice: "Draft placeholder — not a real client testimonial.",
  cta: null,
  ctaNote:
    "No section CTA is rendered because the current #contact destination is a documented placeholder.",
  imageAssetStatus:
    "No approved client testimonial image exists in public/assets/images/testimonials; cards render a token-based placeholder until a real asset is supplied.",
  autoplayInterval: 7000,
  labels: {
    previous: "Previous testimonial",
    next: "Next testimonial",
    pause: "Pause testimonial autoplay",
    play: "Resume testimonial autoplay",
    position: "Testimonial {current} of {total}",
    dots: "Choose a testimonial",
    dot: "Show testimonial {current} of {total}",
    source: "Review source",
    date: "Date",
    caseReference: "Matter type",
    rating: "{rating} out of 5",
  },
  testimonials: [
    {
      id: "pending-approval",
      status: "draft",
      isPlaceholder: true,
      quote:
        "Approved client feedback will appear here after lawyer review and explicit client permission.",
      clientName: "Client details pending approval",
      role: "Role pending verification",
      source: null,
      date: null,
      rating: null,
      caseReference: null,
      image: null,
      imageAlt: "Placeholder client portrait awaiting an approved local asset",
      imagePosition: "center",
      placeholderLabel: "Client image placeholder",
    },
  ],
}
