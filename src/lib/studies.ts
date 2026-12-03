/*
  Majors and minors are typed by brothers, so the same subject arrives as
  "CS", "computer science" or "Computer Science", double majors share a box
  ("Finance, Accounting"), and older profiles put minors in the Major box
  ("Finance, minor in Economics"). This turns both boxes into clean lists so
  the directory can show and filter them.
*/

// Purdue majors whose names contain commas: kept whole instead of split.
const WHOLE = [
  "supply chain, information, and analytics",
  "supply chain, information and analytics",
  "nutrition, fitness, and health",
  "nutrition, fitness and health",
];

// Common short forms. Only unambiguous ones; anything else is shown as typed.
const SHORT: Record<string, string> = {
  cs: "Computer Science",
  ds: "Data Science",
  ee: "Electrical Engineering",
  ece: "Electrical and Computer Engineering",
  cmpe: "Computer Engineering",
  cpe: "Computer Engineering",
  compe: "Computer Engineering",
  me: "Mechanical Engineering",
  ie: "Industrial Engineering",
  aae: "Aeronautical and Astronautical Engineering",
  mis: "Management Information Systems",
  sci: "Supply Chain, Information, and Analytics",
  econ: "Economics",
  stats: "Statistics",
  bme: "Biomedical Engineering",
  che: "Chemical Engineering",
  ce: "Civil Engineering",
};
const SMALL = new Set(["and", "of", "in", "for", "the", "&"]);

function titleCase(s: string) {
  return s
    .split(" ")
    .map((w, i) => {
      if (/[A-Z].*[A-Z]/.test(w)) return w; // keep acronyms like "AI" or "UX"
      const lower = w.toLowerCase();
      return i > 0 && SMALL.has(lower) ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function splitList(text: string): string[] {
  let t = ` ${text} `;
  const kept: string[] = [];
  for (const whole of WHOLE) {
    const at = t.toLowerCase().indexOf(whole);
    if (at >= 0) {
      kept.push(t.slice(at, at + whole.length));
      t = t.slice(0, at) + ` \u0000${kept.length - 1} ` + t.slice(at + whole.length);
    }
  }
  return t
    .split(/\s*(?:[,;/+|]|\s&\s|\bdouble major(?:ing)? in\b|\bdouble major\b)\s*/i)
    .map((part) => part.replace(/\u0000(\d+)/, (_, i) => kept[Number(i)]).trim())
    .map((part) => part.replace(/^(?:and|&)\s+/i, "").replace(/\s+/g, " ").replace(/[.\s]+$/, ""))
    .filter(Boolean)
    .map((part) => SHORT[part.toLowerCase()] ?? titleCase(part));
}

function dedupe(list: string[]) {
  const seen = new Set<string>();
  return list.filter((x) => {
    const k = x.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** { majors, minors } from the Major and Minor boxes. */
export function studies(major?: string | null, minor?: string | null) {
  let majorText = major ?? "";
  const minorParts: string[] = [];
  // "Finance, minor in Economics", "Finance (minor: CS)", "Finance w/ a minor in Econ"
  majorText = majorText.replace(
    /\s*(?:[,;(]|\bw\/|\bwith\b|\band\b|-)?\s*(?:a\s+)?\bminors?\b\s*(?:in|:|-)?\s*([^)]*)\)?/i,
    (_, list: string) => {
      minorParts.push(list);
      return "";
    },
  );
  return {
    majors: dedupe(splitList(majorText)),
    minors: dedupe([...splitList(minor ?? ""), ...minorParts.flatMap(splitList)]),
  };
}
