import type { Column, Dataset } from "./types";

/**
 * Which Excel column is the "basic information" text and which is the price is decided by the column HEADER.
 * Name the new columns e.g. "Basic Info" and "Price" in the Excel files, or edit these patterns.
 */
export const SPEC_LABEL = /basic\s*info|key\s*spec|^specifications?$|product\s*(info|details)|^description$/i;
export const PRICE_LABEL = /^(unit\s*)?price|^cost\b/i;

export function findSpecColumn(ds: Dataset): Column | null {
  return ds.columns.find((c) => SPEC_LABEL.test(c.label.trim())) ?? null;
}

export function findPriceColumn(ds: Dataset): Column | null {
  return ds.columns.find((c) => PRICE_LABEL.test(c.label.trim())) ?? null;
}

/** "25000" -> "৳ 25,000" (lakh grouping used in Bangladesh). Anything else (e.g. "৳ 25,000 / pc", "TBA") is shown as typed. */
export function formatPrice(v: string): string {
  const t = v.trim();
  if (!t) return "";
  const m = t.replace(/,/g, "").match(/^(\d+)(\.\d+)?$/);
  if (!m) return t;
  return `৳ ${Number(m[1]).toLocaleString("en-IN")}${m[2] ?? ""}`;
}
