interface SeoOptions {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function useSeo(options: SeoOptions) {
  const { title, description, image, url } = options;

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
    ogImage: image,
    ogUrl: url,
    twitterCard: "summary_large_image",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  });
}
