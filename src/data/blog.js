export const blogContent = {
  eyebrow: "Legal insights",
  title: "Latest Blog Post",
  introduction:
    "No approved article titles, authors, publication dates, or destinations have been supplied. The cards below are clearly marked draft placeholders and are not published articles.",
  publicationStatus: "draft",
  approvalNote:
    "All blog content is draft pending lawyer review. No published article, author, date, legal citation, court decision, legal advice, external URL, or copyrighted article text is claimed.",
  draftNotice: "Draft placeholder — not a published article.",
  publicationNote:
    "Draft articles — lawyer approval and verified publication details required.",
  cta: null,
  ctaNote:
    "No View All Articles CTA is rendered because no valid article index or destination exists yet.",
  imageAssetStatus:
    "No approved article image exists in public/assets/images/blog; cards render a token-based visual placeholder until an authorized asset is supplied.",
  labels: {
    status: "Publication status",
    category: "Category",
    date: "Published",
    author: "Author",
    readMore: "Read more",
    emptySlotTitle: "Article slot pending approval",
    emptySlotDescription:
      "Reserved for an approved article. No article is claimed.",
  },
  articles: [
    {
      id: "pending-approval",
      status: "draft",
      isPlaceholder: true,
      category: "Category pending approval",
      title: "Article details pending approval",
      excerpt:
        "Draft placeholder only. Replace this card with an approved article title, short summary, and verified publication details before publication.",
      publishedAt: null,
      author: null,
      readMoreUrl: null,
      image: null,
      imageAlt: "Placeholder article visual awaiting an approved local image",
      imagePosition: "center",
      placeholderLabel: "Article visual placeholder",
    },
  ],
}
