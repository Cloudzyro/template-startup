import { site } from "@/content/site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
