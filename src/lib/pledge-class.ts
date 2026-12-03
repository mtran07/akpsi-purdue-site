/*
  Brothers type their own pledge class on My Profile, so the same class can
  arrive as "Beta Eta", "beta eta ", "Beta Eta Class" or "ΒΗ". This turns all
  of those into one label so the directory doesn't split a class in two.
*/

const GREEK: Record<string, string> = {
  α: "Alpha", β: "Beta", γ: "Gamma", δ: "Delta", ε: "Epsilon", ζ: "Zeta", η: "Eta", θ: "Theta",
  ι: "Iota", κ: "Kappa", λ: "Lambda", μ: "Mu", ν: "Nu", ξ: "Xi", ο: "Omicron", π: "Pi",
  ρ: "Rho", σ: "Sigma", ς: "Sigma", τ: "Tau", υ: "Upsilon", φ: "Phi", χ: "Chi", ψ: "Psi", ω: "Omega",
};
const FILLER = new Set(["pledge", "class", "the"]);

// Greek letters that look like Latin ones, for typos like "Βeta" (Greek Β + "eta").
const LOOKALIKE: Record<string, string> = {
  α: "a", β: "b", ε: "e", ζ: "z", η: "h", ι: "i", κ: "k", μ: "m", ν: "n", ο: "o", ρ: "p", τ: "t", υ: "y", χ: "x",
};

export function pledgeClassLabel(raw: string | undefined | null): string {
  if (!raw) return "";
  return raw
    .normalize("NFKC")
    .toLowerCase()
    .split(/[^a-z0-9α-ω]+/)
    .flatMap((word) => {
      if (!word) return [];
      // A word of only Greek letters ("βη") is spelled out; Greek mixed into a
      // Latin word is a lookalike typo and is read as the Latin letter.
      if (/^[α-ω]+$/.test(word)) return [...word].map((ch) => GREEK[ch]).filter(Boolean);
      return [word.replace(/[α-ω]/g, (ch) => LOOKALIKE[ch] ?? "")];
    })
    .filter((w) => w && !FILLER.has(w.toLowerCase()))
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}
