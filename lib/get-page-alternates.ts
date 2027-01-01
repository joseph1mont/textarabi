// file path: lib/get-page-alternates.ts
export function getPageAlternates(path: string, lang: "en" | "ar") {
  // Strip leading/trailing slashes and any "/ar" prefix to isolate the clean route
  const cleanSlug = path
    .replace(/^\/+/, "")
    .replace(/^ar(\/|$)/, "")
    .replace(/\/+$/, "");

  const enUrl = cleanSlug
    ? `https://textarabi.com{cleanSlug}/`
    : "https://textarabi.com/";

  const arUrl = cleanSlug
    ? `https://textarabi.com{cleanSlug}/`
    : "https://textarabi.com/ar/";

  return {
    canonical: lang === "ar" ? arUrl : enUrl,
    languages: {
      en: enUrl,
      ar: arUrl,
      "x-default": enUrl,
    },
  };
}
