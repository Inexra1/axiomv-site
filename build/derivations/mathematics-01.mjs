/* Original proofs for Mathematics 1 — Sets.
 * Proof by double containment is the expected standard at this level: show each
 * set is a subset of the other. Stating the law is not a proof. */
export const derivations = {
  "de-morgan-proof": {
    title: "Proof of (A ∪ B)′ = A′ ∩ B′ by double containment",
    steps: [
      "Let x be any element of the universal set. We show x ∈ (A ∪ B)′ exactly when x ∈ A′ ∩ B′.",
      "First direction. Suppose x ∈ (A ∪ B)′. By definition of complement, x ∉ A ∪ B, so x is in neither A nor B.",
      "Then x ∉ A, so x ∈ A′; and x ∉ B, so x ∈ B′. Hence x ∈ A′ ∩ B′.",
      "Second direction. Suppose x ∈ A′ ∩ B′. Then x ∈ A′ and x ∈ B′, so x ∉ A and x ∉ B.",
      "So x is in neither set, which means x ∉ A ∪ B, and therefore x ∈ (A ∪ B)′.",
      "Both containments hold, so the two sets are equal.",
    ],
    after: "The second law (A ∩ B)′ = A′ ∪ B′ runs the same way with 'and' exchanged for 'or' throughout. Write it out yourself once; the pattern is the whole point, and it is what makes the laws memorable rather than arbitrary.",
  },
  "subset-count": {
    title: "Why a set with n elements has 2ⁿ subsets",
    steps: [
      "Building a subset means making n independent decisions, one per element.",
      "For each element there are exactly two choices: put it in the subset, or leave it out.",
      "The number of ways to make n independent two-way choices is 2 × 2 × ... × 2, with n factors.",
      "That product is 2ⁿ.",
      "Check it on a small case: {a, b} gives ∅, {a}, {b}, {a, b} — four subsets, and 2² = 4.",
    ],
    after: "Two consequences follow immediately: exactly one of the 2ⁿ subsets is empty, and exactly one is the whole set, so a set with n elements has 2ⁿ − 2 proper non-empty subsets. The current CBSE syllabus does not name this result, so treat it as an extension that supports counting questions rather than as a guaranteed exam topic.",
  },
};
