import { marked } from "marked";
import privacyRaw from "../content/legal/privacy-policy.md?raw";
import termsRaw from "../content/legal/terms.md?raw";

/** Legal texts copied from Sabumbi's Notion pages; rendered at build/SSR time. */
export const privacyHtml = marked.parse(privacyRaw, { async: false }) as string;
export const termsHtml = marked.parse(termsRaw, { async: false }) as string;
