/* Mathematics 1 — Sets. Five 100-mark papers. */

const S = (name, note, questions) => ({ name, note, questions });
const q = (marks, text, sol, marking) => ({ marks, q: text, sol, marking });

export const papers = [
  {
    level: "Foundation",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Marks are shown against each question. Show the working for every set operation; an answer written without the intermediate sets loses method marks. " +
      "Take N = {1, 2, 3, …} unless a question states otherwise. This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Define a set.", "A well-defined collection of distinct objects, where 'well-defined' means that any given object can be decided to belong or not belong.", "1 mark."),
        q(1, "Write {2, 4, 6, 8} in set-builder form.", "{2n : n ∈ N, 1 ≤ n ≤ 4}, or {x : x is an even natural number, 2 ≤ x ≤ 8}.", "1 mark."),
        q(1, "How many subsets does a set with 4 elements have?", "2⁴ = 16.", "1 mark."),
        q(1, "Is {0} the empty set?", "No. It is a singleton set containing the element 0.", "1 mark."),
        q(1, "Write the interval [−2, 5) in set-builder form.", "{x ∈ R : −2 ≤ x < 5}.", "1 mark."),
        q(1, "If A = {1, 2} and B = {2, 3}, find A ∩ B.", "{2}.", "1 mark."),
        q(1, "What is n(∅)?", "Zero.", "1 mark."),
        q(1, "State De Morgan's first law.", "(A ∪ B)′ = A′ ∩ B′.", "1 mark."),
        q(1, "Are {1, 2, 3} and {a, b, c} equal?", "No. They are equivalent, since both have 3 elements, but their elements differ.", "1 mark."),
        q(1, "Write (−∞, 3] as an inequality.", "x ≤ 3, with x ∈ R.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Write A = {x ∈ Z : −3 < x ≤ 2} in roster form and state n(A).",
          "The integers satisfying the condition are −2, −1, 0, 1, 2. So A = {−2, −1, 0, 1, 2} and n(A) = 5.",
          "1 mark for the roster; 1 mark for n(A)."),
        q(2, "Distinguish between equal and equivalent sets with an example.",
          "Equal sets have exactly the same elements: {1, 2} = {2, 1}. " +
          "Equivalent sets have the same number of elements but not necessarily the same elements: {1, 2} and {a, b} are equivalent but not equal. " +
          "For finite sets, equal implies equivalent, but not conversely.",
          "1 mark for the distinction; 1 mark for a correct example."),
        q(2, "If A = {1, 2, 3, 4, 5} and B = {4, 5, 6}, find A − B and B − A.",
          "A − B = {1, 2, 3} and B − A = {6}. " +
          "They are not equal, which shows that set difference is not commutative.",
          "1 mark for each difference; award the second mark only with the observation."),
        q(2, "State whether the following are finite or infinite: (a) {x ∈ N : x < 10}, (b) {x ∈ R : 0 < x < 1}.",
          "(a) Finite: the elements are 1 to 9, so n = 9. " +
          "(b) Infinite: there are infinitely many real numbers between 0 and 1, even though the interval is bounded.",
          "1 mark each, with the reason in (b)."),
        q(2, "In a class of 35, 20 play cricket and 15 play hockey. If 8 play both, how many play at least one?",
          "n(C ∪ H) = 20 + 15 − 8 = 27.",
          "1 mark for the formula; 1 mark for 27.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "If U = {1, 2, 3, 4, 5, 6, 7, 8, 9}, A = {1, 3, 5, 7, 9} and B = {2, 3, 5, 7}, find (A ∪ B)′ and verify that it equals A′ ∩ B′.",
          "A ∪ B = {1, 2, 3, 5, 7, 9}, so (A ∪ B)′ = {4, 6, 8}. " +
          "A′ = {2, 4, 6, 8} and B′ = {1, 4, 6, 8, 9}, so A′ ∩ B′ = {4, 6, 8}. " +
          "The two results agree, confirming De Morgan's first law.",
          "1 mark for (A ∪ B)′; 1 mark for A′ ∩ B′; 1 mark for the verification statement."),
        q(3, "How many subsets of {a, b, c, d, e} contain the element a? Explain your reasoning.",
          "Fix a in the subset. The remaining four elements are each either included or not, giving 2⁴ = 16 subsets. " +
          "Alternative count: total subsets 2⁵ = 32, and exactly half contain a by symmetry.",
          "1 mark for fixing a; 1 mark for 2⁴; 1 mark for 16 with reasoning."),
        q(3, "Solve 2x + 3 ≤ 11 for x ∈ N and write the solution as a set. Then solve it for x ∈ R and write the answer as an interval.",
          "2x ≤ 8, so x ≤ 4. " +
          "For x ∈ N: {1, 2, 3, 4}. " +
          "For x ∈ R: (−∞, 4].",
          "1 mark for the inequality; 1 mark for the set; 1 mark for the interval."),
        q(3, "Draw a Venn diagram for three sets A, B, C and shade the region representing A ∩ (B ∪ C).",
          "The region is the part of A that lies inside B or inside C. " +
          "Equivalently it is the union of the parts of A inside B and inside C: (A ∩ B) ∪ (A ∩ C). " +
          "The shading covers A-only, A∩B-only, A∩C-only and the triple region, but excludes the part of A outside both B and C.",
          "1 mark for a correct diagram; 1 mark for the region description; 1 mark for the distributive form."),
        q(3, "In a survey of 60 people, 35 read magazine X, 25 read Y, and 10 read both. How many read neither?",
          "n(X ∪ Y) = 35 + 25 − 10 = 50. Neither = 60 − 50 = 10.",
          "1 mark for the union; 1 mark for the subtraction from 60; 1 mark for 10."),
        q(3, "Show that A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) by taking a specific example with A = {1, 2, 3, 4}, B = {2, 4, 6}, C = {3, 4, 5}.",
          "B ∪ C = {2, 3, 4, 5, 6}, so A ∩ (B ∪ C) = {2, 3, 4}. " +
          "A ∩ B = {2, 4} and A ∩ C = {3, 4}, so (A ∩ B) ∪ (A ∩ C) = {2, 3, 4}. " +
          "Both sides equal {2, 3, 4}, consistent with the distributive law.",
          "1 mark for each side; 1 mark for the conclusion. (Note that an example illustrates but does not prove the law.)")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "In a class of 45 students, 22 take Maths, 20 take Physics, 18 take Chemistry, 8 take Maths and Physics, 7 take Physics and Chemistry, 6 take Maths and Chemistry, and 3 take all three. Find how many take exactly one subject and how many take none.",
          "Exactly one subject: Maths only = 22 − 8 − 6 + 3 = 11; Physics only = 20 − 8 − 7 + 3 = 8; Chemistry only = 18 − 7 − 6 + 3 = 8. " +
          "Total exactly one = 11 + 8 + 8 = 27. " +
          "At least one = 22 + 20 + 18 − 8 − 7 − 6 + 3 = 42. " +
          "None = 45 − 42 = 3.",
          "3 marks for the three 'only' regions; 1 mark for the total of exactly one; 1 mark for the complement."),
        q(5, "Prove that A − (B ∪ C) = (A − B) ∩ (A − C).",
          "Let x ∈ A − (B ∪ C). Then x ∈ A and x ∉ B ∪ C, so x ∉ B and x ∉ C. " +
          "Since x ∈ A and x ∉ B, x ∈ A − B. Since x ∈ A and x ∉ C, x ∈ A − C. Hence x ∈ (A − B) ∩ (A − C). " +
          "Conversely, let x ∈ (A − B) ∩ (A − C). Then x ∈ A − B, so x ∈ A and x ∉ B; and x ∈ A − C, so x ∈ A and x ∉ C. " +
          "Therefore x ∈ A and x is in neither B nor C, i.e. x ∉ B ∪ C, so x ∈ A − (B ∪ C). " +
          "Each set is contained in the other, so they are equal.",
          "2 marks for the forward containment; 2 marks for the reverse; 1 mark for the conclusion."),
        q(5, "A set has 6 elements. How many subsets contain at least two elements?",
          "Total subsets = 2⁶ = 64. " +
          "Subsets with 0 elements: 1 (the empty set). Subsets with exactly 1 element: 6. " +
          "Subsets with at least two = 64 − 1 − 6 = 57.",
          "2 marks for the total; 1 mark for each excluded category; 1 mark for 57."),
        q(5, "In a group of 100 students, 60 like orange juice, 50 like apple juice, and 30 like both. Find the number who like exactly one of the two, and verify your answer using a Venn diagram.",
          "n(O ∪ A) = 60 + 50 − 30 = 80. " +
          "Orange only = 60 − 30 = 30; apple only = 50 − 30 = 20. " +
          "Exactly one = 30 + 20 = 50. " +
          "Venn check: orange only 30, both 30, apple only 20, total inside 80; neither = 100 − 80 = 20. " +
          "Exactly one alternative route: n(O) + n(A) − 2n(O ∩ A) = 60 + 50 − 60 = 50. Agrees.",
          "2 marks for the 'only' regions; 1 mark for the total; 1 mark for the diagram description; 1 mark for the verification.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "State and prove both of De Morgan's laws.",
          "Law I: (A ∪ B)′ = A′ ∩ B′. " +
          "Let x ∈ (A ∪ B)′. Then x ∉ A ∪ B, so x ∉ A and x ∉ B, giving x ∈ A′ ∩ B′. " +
          "Conversely, if x ∈ A′ ∩ B′ then x ∉ A and x ∉ B, so x ∉ A ∪ B, hence x ∈ (A ∪ B)′. " +
          "Law II: (A ∩ B)′ = A′ ∪ B′. " +
          "Let x ∈ (A ∩ B)′. Then x ∉ A ∩ B, so x is not in both — that is, x ∉ A or x ∉ B, hence x ∈ A′ ∪ B′. " +
          "Conversely, if x ∈ A′ ∪ B′ then x ∉ A or x ∉ B, so x cannot be in both, so x ∉ A ∩ B and x ∈ (A ∩ B)′. " +
          "Both laws follow from double containment.",
          "3 marks per law: 1 for the statement, 2 for the two containments. Deduct if only one direction is shown."),
        q(6, "In a survey of 140 people, 70 read English newspapers, 60 read Hindi, 50 read regional-language papers, 30 read English and Hindi, 25 read Hindi and regional, 20 read English and regional, and 10 read all three. Find the number reading exactly two languages, and the number reading at least one.",
          "All three = 10. English and Hindi only = 30 − 10 = 20; Hindi and regional only = 25 − 10 = 15; English and regional only = 20 − 10 = 10. " +
          "Exactly two = 20 + 15 + 10 = 45. " +
          "At least one = 70 + 60 + 50 − 30 − 25 − 20 + 10 = 115. " +
          "Check with regions: English only = 70 − 20 − 10 − 10 = 30; Hindi only = 60 − 20 − 15 − 10 = 15; regional only = 50 − 10 − 15 − 10 = 15. " +
          "Sum = 30 + 15 + 15 + 20 + 15 + 10 + 10 = 115. " +
          "None = 140 − 115 = 25.",
          "2 marks for the three 'two-only' regions; 1 mark for 45; 2 marks for the union; 1 mark for the region check."),
        q(6, "Explain, with proofs, why every set is a subset of itself and why the empty set is a subset of every set. Then determine whether ∅ ⊆ {∅} and whether {∅} ⊆ ∅.",
          "A ⊆ B means every element of A is an element of B. " +
          "Every set is a subset of itself: if x ∈ A then trivially x ∈ A, so the condition holds. " +
          "The empty set is a subset of every set B: the statement 'for all x, if x ∈ ∅ then x ∈ B' is vacuously true, because there is no x ∈ ∅ for which the condition could fail. Equivalently, assuming ∅ ⊄ B would require an element of ∅ not in B, and no such element exists. " +
          "∅ ⊆ {∅} is true, because ∅ is a subset of every set. " +
          "{∅} ⊆ ∅ is false, because the set {∅} has one element, ∅, which is not an element of ∅ (the empty set has no elements). " +
          "So the two statements are not symmetric, and the asymmetry comes entirely from the difference between ∅ as an element and ∅ as a set.",
          "2 marks for the self-subset proof; 2 marks for the vacuous-truth proof of ∅ ⊆ B; 2 marks for the two directional claims with justification."),
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Define union, intersection and difference of sets, with one example of each. " +
          "(b) Prove that n(A ∪ B) = n(A) + n(B) − n(A ∩ B). " +
          "(c) In a class of 50 students, 26 play football, 24 play cricket and 12 play both. Draw a Venn diagram, find the number playing only football, only cricket, at least one game, and neither.",
          "(a) A ∪ B = {x : x ∈ A or x ∈ B}. Example: {1,2} ∪ {2,3} = {1,2,3}. " +
          "A ∩ B = {x : x ∈ A and x ∈ B}. Example: {1,2} ∩ {2,3} = {2}. " +
          "A − B = {x : x ∈ A and x ∉ B}. Example: {1,2} − {2,3} = {1}. " +
          "(b) Split A ∪ B into three disjoint parts: A − B, A ∩ B, and B − A. " +
          "n(A) = n(A − B) + n(A ∩ B) and n(B) = n(B − A) + n(A ∩ B). " +
          "Adding: n(A) + n(B) = n(A − B) + n(B − A) + 2n(A ∩ B) = n(A ∪ B) + n(A ∩ B), since the three disjoint parts sum to the union. " +
          "Rearranging gives the required result. " +
          "(c) Both = 12. Football only = 26 − 12 = 14. Cricket only = 24 − 12 = 12. " +
          "At least one = 14 + 12 + 12 = 38 (or 26 + 24 − 12 = 38). " +
          "Neither = 50 − 38 = 12. " +
          "The Venn diagram shows two overlapping circles inside a rectangle: 14 in the left-only region, 12 in the overlap, 12 in the right-only region, 12 outside both circles.",
          "(a) 4 marks. (b) 5 marks: 2 for the disjoint decomposition, 2 for the addition, 1 for the conclusion. (c) 3 marks for the regions and the two totals."),
        q(12, "(a) Write the interval [−3, 4) in set-builder notation and represent it on a number line, explaining the choice of brackets. " +
          "(b) If U = R, A = (−2, 5] and B = [1, 7), find A ∪ B, A ∩ B, A − B and A′ in interval notation. " +
          "(c) Verify that (A ∩ B)′ = A′ ∪ B′ using these intervals.",
          "(a) [−3, 4) = {x ∈ R : −3 ≤ x < 4}. " +
          "The square bracket at −3 means the endpoint is included (x can equal −3); the round bracket at 4 means it is excluded (x cannot equal 4). " +
          "On the number line there is a filled circle at −3, an open circle at 4, and a thick segment between them. " +
          "(b) A = (−2, 5] and B = [1, 7). " +
          "A ∪ B = (−2, 7): the intervals overlap, so the union runs from the lower end of A to the upper end of B. " +
          "A ∩ B = [1, 5]: the overlap starts at 1 (included, since 1 ∈ B and 1 ∈ A) and ends at 5 (included, since 5 ∈ A and 5 < 7). " +
          "A − B = (−2, 1): the part of A below 1, with 1 excluded because 1 ∈ B. " +
          "A′ = (−∞, −2] ∪ (5, ∞): everything outside A, with −2 included (since A excludes it) and 5 excluded (since A includes it). " +
          "(c) A ∩ B = [1, 5], so (A ∩ B)′ = (−∞, 1) ∪ (5, ∞). " +
          "A′ ∪ B′ = [(−∞, −2] ∪ (5, ∞)] ∪ [(−∞, 1) ∪ [7, ∞)] = (−∞, 1) ∪ (5, ∞). " +
          "The two agree, as De Morgan's second law requires.",
          "(a) 3 marks: 1 for the notation, 1 for the number line, 1 for the bracket reasoning. (b) 6 marks, 1.5 each. (c) 3 marks.")
      ])
    ]
  },

  {
    level: "Easy to moderate",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Where a proof is asked, use double containment. Take N = {1, 2, 3, …} and Z for the integers. " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Write the set of vowels in 'mathematics'.", "{a, e, i}.", "1 mark."),
        q(1, "What is the cardinal number of the set of months with 31 days?", "Seven.", "1 mark."),
        q(1, "Is {{1, 2}} a subset of {1, 2, 3}?", "No. Its element {1, 2} is a set, not one of 1, 2, 3.", "1 mark."),
        q(1, "Write {x : x ∈ R, −1 < x ≤ 2} in interval notation.", "(−1, 2].", "1 mark."),
        q(1, "Define the universal set.", "The set containing all the objects under consideration in a given problem; complements are taken with respect to it.", "1 mark."),
        q(1, "If A ⊆ B, what is A ∪ B?", "B.", "1 mark."),
        q(1, "If A ⊆ B, what is A ∩ B?", "A.", "1 mark."),
        q(1, "How many elements does the power set of a 3-element set have?", "2³ = 8.", "1 mark."),
        q(1, "State De Morgan's second law.", "(A ∩ B)′ = A′ ∪ B′.", "1 mark."),
        q(1, "Is ∅ a subset of {1, 2}?", "Yes — the empty set is a subset of every set.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Find the number of subsets of A = {1, 2, 3, 4, 5, 6} that do not contain the element 1.",
          "Excluding 1 leaves 5 elements, and each may be in or out: 2⁵ = 32. " +
          "Alternatively, of the 64 subsets, exactly half contain 1, leaving 32.",
          "1 mark for the reasoning; 1 mark for 32."),
        q(2, "If n(A) = 12, n(B) = 10 and n(A ∪ B) = 18, find n(A ∩ B).",
          "n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 12 + 10 − 18 = 4.",
          "1 mark for the rearrangement; 1 mark for 4."),
        q(2, "Write A = {x : x = 3n, n ∈ Z, −2 ≤ n ≤ 2} in roster form.",
          "Substituting n = −2, −1, 0, 1, 2 gives A = {−6, −3, 0, 3, 6}.",
          "1 mark for the correct elements; 1 mark for the braces and n(A) = 5 if stated."),
        q(2, "Represent A = {x ∈ R : x ≥ −1} on a number line and in interval notation.",
          "The interval is [−1, ∞). " +
          "On the number line there is a filled circle at −1 and a thick line extending to the right, with an arrow indicating it continues without bound.",
          "1 mark for the interval; 1 mark for the diagram with the filled circle."),
        q(2, "Show that A − B and B − A are disjoint.",
          "Suppose x ∈ (A − B) ∩ (B − A). " +
          "Then x ∈ A − B gives x ∈ A, and x ∈ B − A gives x ∉ A — a contradiction. " +
          "So no such x exists and the intersection is empty; the sets are disjoint.",
          "1 mark for the contradiction argument; 1 mark for the conclusion.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "If A = {1, 2, 3, 4}, B = {3, 4, 5, 6} and C = {4, 5, 6, 7}, find A ∪ B ∪ C and A ∩ B ∩ C.",
          "A ∪ B ∪ C = {1, 2, 3, 4, 5, 6, 7}. " +
          "A ∩ B ∩ C = {4}, the only element common to all three.",
          "2 marks for the union; 1 mark for the intersection."),
        q(3, "In a group of 25 people, 12 speak Tamil and 18 speak English. If everyone speaks at least one language, how many speak both?",
          "25 = 12 + 18 − n(T ∩ E), so n(T ∩ E) = 30 − 25 = 5.",
          "1 mark for the formula; 1 mark for the substitution; 1 mark for 5."),
        q(3, "Prove that A ∪ (A ∩ B) = A.",
          "Let x ∈ A ∪ (A ∩ B). Then x ∈ A, or x ∈ A ∩ B. In the second case x ∈ A as well. So in either case x ∈ A, giving A ∪ (A ∩ B) ⊆ A. " +
          "Conversely, if x ∈ A then certainly x ∈ A ∪ (A ∩ B), so A ⊆ A ∪ (A ∩ B). " +
          "Therefore the sets are equal.",
          "2 marks for the forward containment; 1 mark for the reverse and conclusion."),
        q(3, "How many subsets of {1, 2, 3, 4, 5, 6, 7} contain 1 but not 7?",
          "Fix 1 as included and 7 as excluded. The remaining five elements (2 to 6) are each free: 2⁵ = 32.",
          "1 mark for fixing both conditions; 1 mark for 2⁵; 1 mark for 32."),
        q(3, "If A and B are disjoint sets with n(A) = 8 and n(B) = 11, find n(A ∪ B) and n(A − B).",
          "Disjoint means A ∩ B = ∅, so n(A ∪ B) = 8 + 11 = 19. " +
          "n(A − B) = n(A) − n(A ∩ B) = 8 − 0 = 8.",
          "1 mark for 19; 1 mark for 8; 1 mark for justifying A − B = A."),
        q(3, "Show by an example that (A − B) − C is not always equal to A − (B − C).",
          "Let A = {1, 2, 3, 4}, B = {2, 3}, C = {3}. " +
          "(A − B) = {1, 4}, so (A − B) − C = {1, 4}. " +
          "B − C = {2}, so A − (B − C) = {1, 3, 4}. " +
          "The results differ, so subtraction is not associative.",
          "1 mark for each side; 1 mark for the conclusion.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "In a survey of 80 households, 45 have a refrigerator, 40 have a washing machine and 25 have both. How many have exactly one appliance, and how many have neither?",
          "Refrigerator only = 45 − 25 = 20; washing machine only = 40 − 25 = 15. " +
          "Exactly one = 20 + 15 = 35. " +
          "At least one = 45 + 40 − 25 = 60. Neither = 80 − 60 = 20.",
          "2 marks for the 'only' regions; 1 mark for 35; 1 mark for the union; 1 mark for 20."),
        q(5, "Prove that A ∩ (B − C) = (A ∩ B) − (A ∩ C).",
          "Let x ∈ A ∩ (B − C). Then x ∈ A, and x ∈ B − C so x ∈ B and x ∉ C. " +
          "Hence x ∈ A ∩ B, and x ∉ A ∩ C because x ∉ C. So x ∈ (A ∩ B) − (A ∩ C). " +
          "Conversely, let x ∈ (A ∩ B) − (A ∩ C). Then x ∈ A ∩ B, so x ∈ A and x ∈ B. And x ∉ A ∩ C, which — since x ∈ A — forces x ∉ C. " +
          "So x ∈ B − C, and with x ∈ A we get x ∈ A ∩ (B − C). " +
          "Double containment gives equality.",
          "2 marks for the forward direction; 2 marks for the reverse; 1 mark for the conclusion."),
        q(5, "In a class of 60 students, 34 study Mathematics, 26 study Physics and 20 study Chemistry. 14 study Mathematics and Physics, 10 study Physics and Chemistry, 8 study Mathematics and Chemistry, and 5 study all three. How many study none of the three?",
          "At least one = 34 + 26 + 20 − 14 − 10 − 8 + 5 = 80 − 32 + 5 = 53. " +
          "None = 60 − 53 = 7. " +
          "Check regions: all three 5; M&P only 9; P&C only 5; M&C only 3; M only 34 − 9 − 3 − 5 = 17; P only 26 − 9 − 5 − 5 = 7; C only 20 − 5 − 3 − 5 = 7. Sum = 5 + 9 + 5 + 3 + 17 + 7 + 7 = 53.",
          "2 marks for the formula and union; 1 mark for 7; 2 marks for the region check."),
        q(5, "Let U = {x ∈ N : x ≤ 20}. Define A as the set of even numbers in U and B as the set of multiples of 3 in U. Find A′, B′, A ∩ B and (A ∪ B)′, and verify one of De Morgan's laws.",
          "A = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20}; B = {3, 6, 9, 12, 15, 18}. " +
          "A′ = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19}; B′ = all numbers in U not divisible by 3 = {1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20}. " +
          "A ∩ B = {6, 12, 18}. " +
          "A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20}, so (A ∪ B)′ = {1, 5, 7, 11, 13, 17, 19}. " +
          "A′ ∩ B′ = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19} ∩ {1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20} = {1, 5, 7, 11, 13, 17, 19}. " +
          "The two agree, verifying (A ∪ B)′ = A′ ∩ B′.",
          "1 mark for each of A′ and B′; 1 mark for A ∩ B; 1 mark for (A ∪ B)′; 1 mark for the verification.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "Explain the difference between a Venn diagram and a formal proof, and illustrate with the claim (A ∪ B)′ = A′ ∩ B′.",
          "A Venn diagram shows one instance of the relationship among sets. It can display that in the drawn case the two regions coincide, and it can exhibit a counterexample by showing that in some arrangement the regions differ. " +
          "But a diagram is a drawing of particular sets, not of arbitrary ones; it cannot establish a statement that must hold for every choice of A and B. " +
          "A formal proof works with an arbitrary element x and the definitions of membership, so its conclusion carries for every set without exception. " +
          "For (A ∪ B)′ = A′ ∩ B′: the diagram shows the region outside both circles shaded, and the reader sees it matches the region outside A and outside B. That is excellent intuition. " +
          "The proof: x ∈ (A ∪ B)′ ⟺ x ∉ A ∪ B ⟺ x ∉ A and x ∉ B ⟺ x ∈ A′ ∩ B′. Each step is an equivalence, so the sets coincide for arbitrary A and B. " +
          "The right response to 'prove or disprove using Venn diagrams' is to use the diagram for a counterexample if the statement is false, and a double-containment proof if it is true.",
          "2 marks for the diagram's limits; 2 marks for the nature of the formal proof; 2 marks for the worked illustration."),
        q(6, "A school offers three clubs. 40 students join Drama, 35 join Music, 30 join Art, 18 join Drama and Music, 15 join Music and Art, 12 join Drama and Art, and 6 join all three. If the school has 100 students, find the number in exactly one club, exactly two clubs, and no club.",
          "All three = 6. D&M only = 12; M&A only = 9; D&A only = 6. " +
          "Exactly two = 12 + 9 + 6 = 27. " +
          "D only = 40 − 12 − 6 − 6 = 16; M only = 35 − 12 − 9 − 6 = 8; A only = 30 − 6 − 9 − 6 = 9. " +
          "Exactly one = 16 + 8 + 9 = 33. " +
          "At least one = 33 + 27 + 6 = 66 (or 40 + 35 + 30 − 18 − 15 − 12 + 6 = 66). " +
          "None = 100 − 66 = 34.",
          "2 marks for the 'two-only' regions; 2 marks for the 'one-only' regions; 1 mark for 33 and 27; 1 mark for 34 with the union check."),
        q(6, "Prove that for any three sets A, B and C, A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).",
          "Let x ∈ A ∪ (B ∩ C). Then x ∈ A, or x ∈ B ∩ C. " +
          "If x ∈ A, then x ∈ A ∪ B and x ∈ A ∪ C, so x lies in their intersection. " +
          "If x ∈ B ∩ C, then x ∈ B and x ∈ C, so x ∈ A ∪ B and x ∈ A ∪ C, and again x lies in the intersection. " +
          "Hence A ∪ (B ∩ C) ⊆ (A ∪ B) ∩ (A ∪ C). " +
          "Conversely, let x ∈ (A ∪ B) ∩ (A ∪ C). Then x ∈ A ∪ B and x ∈ A ∪ C. " +
          "If x ∈ A we are done. If x ∉ A, then from x ∈ A ∪ B we get x ∈ B, and from x ∈ A ∪ C we get x ∈ C, so x ∈ B ∩ C, hence x ∈ A ∪ (B ∩ C). " +
          "So (A ∪ B) ∩ (A ∪ C) ⊆ A ∪ (B ∩ C), and the two sets are equal.",
          "2 marks for the forward direction; 3 marks for the reverse, which requires the case split on x ∈ A; 1 mark for the conclusion.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Define the power set of a set and find P(A) for A = {1, 2, 3}. " +
          "(b) State how many elements P(A) has when n(A) = n, and justify the formula. " +
          "(c) How many subsets of A = {1, 2, 3, 4, 5} have (i) exactly 2 elements, (ii) at least 4 elements, (iii) an odd number of elements?",
          "(a) The power set P(A) is the set of all subsets of A. For A = {1, 2, 3}: " +
          "P(A) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}. " +
          "(b) n(P(A)) = 2ⁿ. Justification: constructing a subset amounts to making n independent binary decisions — include or exclude each element — so the number of possible subsets is 2 × 2 × … × 2 (n factors) = 2ⁿ. " +
          "(c) For A with 5 elements, total subsets = 32. " +
          "(i) Exactly 2 elements: C(5,2) = 10. " +
          "(ii) At least 4 elements: exactly 4 = C(5,4) = 5, exactly 5 = C(5,5) = 1, total 6. " +
          "(iii) Odd number of elements: sizes 1, 3, 5 give 5 + 10 + 1 = 16. This is exactly half of 32, which is a general fact — for any non-empty set, half the subsets have an odd number of elements, because pairing each subset with its complement toggles parity.",
          "(a) 4 marks: 2 for the definition, 2 for the eight subsets listed correctly. (b) 3 marks. (c) 5 marks: 1 for (i), 2 for (ii), 2 for (iii) including the halving argument."),
        q(12, "(a) State the counting formula for three sets and explain why the final term is added rather than subtracted. " +
          "(b) In a survey of 200 people, 90 use a smartphone, 80 use a tablet and 70 use a laptop. 40 use a smartphone and a tablet, 30 use a tablet and a laptop, 25 use a smartphone and a laptop, and 15 use all three. Find the number using exactly one device, exactly two devices, and none. " +
          "(c) Check your answer by summing the seven Venn regions.",
          "(a) n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C). " +
          "An element in all three is counted three times in the sum of the single sets, then subtracted three times in the pairwise terms, so it has been counted zero times. Adding n(A ∩ B ∩ C) once restores it to a count of exactly one. " +
          "(b) All three = 15. S&T only = 25; T&L only = 15; S&L only = 10. Exactly two = 25 + 15 + 10 = 50. " +
          "S only = 90 − 25 − 10 − 15 = 40; T only = 80 − 25 − 15 − 15 = 25; L only = 70 − 10 − 15 − 15 = 30. Exactly one = 95. " +
          "At least one = 90 + 80 + 70 − 40 − 30 − 25 + 15 = 240 − 95 + 15 = 160. None = 200 − 160 = 40. " +
          "(c) Sum of regions = 40 + 25 + 30 + 25 + 15 + 10 + 15 = 160, which matches the union figure; and 200 − 160 = 40, matching the 'none' figure.",
          "(a) 4 marks: 2 for the formula, 2 for the explanation. (b) 6 marks. (c) 2 marks.")
      ])
    ]
  },

  {
    level: "Moderate",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Proofs must use arbitrary elements, not examples. State the universal set wherever a complement is taken. " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Is the set of prime numbers between 10 and 12 empty?", "Yes. There is no prime strictly between 10 and 12.", "1 mark."),
        q(1, "Write {3, 6, 9, 12, …} in set-builder form.", "{3n : n ∈ N}.", "1 mark."),
        q(1, "If A ⊆ B and B ⊆ C, what can you conclude?", "A ⊆ C, by transitivity of inclusion.", "1 mark."),
        q(1, "What is (A′)′?", "A — the complement of the complement is the original set.", "1 mark."),
        q(1, "How many elements does P(∅) have?", "2⁰ = 1, since the only subset of ∅ is ∅ itself.", "1 mark."),
        q(1, "Write A ∪ A′ in terms of the universal set.", "U.", "1 mark."),
        q(1, "Is (2, 5) the same set as {2, 5}?", "No. (2, 5) is an open interval of real numbers; {2, 5} is a set of two integers.", "1 mark."),
        q(1, "If n(A) = n(B) = 10 and A ∩ B = ∅, find n(A ∪ B).", "20.", "1 mark."),
        q(1, "Can a set be an element of itself?", "Not in the sets studied at this level; A ∈ A is not permitted, and in any case a set's elements are simpler objects than the set.", "1 mark."),
        q(1, "What is the complement of U?", "∅.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Prove that if A ⊆ B then A ∪ B = B.",
          "Since A ⊆ B, every element of A is in B, so every element of A ∪ B is in B: A ∪ B ⊆ B. " +
          "Conversely B ⊆ A ∪ B by definition of union. Hence the two sets are equal.",
          "1 mark for each containment."),
        q(2, "Find the number of subsets of a 4-element set that contain at least one element.",
          "Total subsets = 16. The only subset with no elements is ∅. So at least one element: 16 − 1 = 15.",
          "1 mark for the total; 1 mark for 15 with the exclusion justified."),
        q(2, "If A = {x ∈ R : x² = 9} and B = {x ∈ Z : −3 ≤ x ≤ 3}, describe A and B and state the relation between them.",
          "A = {−3, 3} (both are real numbers whose square is 9). " +
          "B = {−3, −2, −1, 0, 1, 2, 3}. " +
          "A ⊆ B, since every element of A is an integer between −3 and 3.",
          "1 mark for the two sets; 1 mark for the inclusion."),
        q(2, "Explain why {∅} has one element while ∅ has none.",
          "{∅} is a set whose single element is the empty set — it is a box containing an empty box. " +
          "∅ is a set with no elements at all. " +
          "Their cardinal numbers are 1 and 0 respectively.",
          "1 mark for the distinction; 1 mark for the cardinal numbers."),
        q(2, "Show that A ∩ (A′ ∪ B) = A ∩ B.",
          "A ∩ (A′ ∪ B) = (A ∩ A′) ∪ (A ∩ B) by distributivity = ∅ ∪ (A ∩ B) = A ∩ B. " +
          "The step uses A ∩ A′ = ∅, the complement law.",
          "1 mark for the distributive step; 1 mark for the complement law and result.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "In a survey of 500 people, 260 read newspaper A, 240 read B, 200 read C, 100 read A and B, 80 read B and C, 70 read A and C, and 40 read all three. How many read at least one and how many read none?",
          "At least one = 260 + 240 + 200 − 100 − 80 − 70 + 40 = 700 − 250 + 40 = 490. " +
          "None = 500 − 490 = 10.",
          "2 marks for the union; 1 mark for 10."),
        q(3, "Prove that A − (A − B) = A ∩ B.",
          "Let x ∈ A − (A − B). Then x ∈ A and x ∉ A − B. " +
          "Since x ∈ A, x ∉ A − B means x must be in B (otherwise it would be an element of A not in B). So x ∈ A ∩ B. " +
          "Conversely, if x ∈ A ∩ B then x ∈ A and x ∈ B, so x ∉ A − B, hence x ∈ A − (A − B). " +
          "Double containment gives the result.",
          "2 marks for the forward direction; 1 mark for the reverse and conclusion."),
        q(3, "If A and B have 4 and 6 elements respectively, what are the minimum and maximum possible values of n(A ∪ B)?",
          "n(A ∪ B) = 10 − n(A ∩ B). " +
          "The intersection is largest when B contains A, so n(A ∩ B) = 4 and n(A ∪ B) = 6 (minimum). " +
          "The intersection is smallest when A and B are disjoint, so n(A ∪ B) = 10 (maximum).",
          "1 mark for the formula; 1 mark for the minimum with reasoning; 1 mark for the maximum."),
        q(3, "Write the set {x ∈ R : |x − 2| ≤ 3} in interval notation and represent it on a number line.",
          "|x − 2| ≤ 3 means −3 ≤ x − 2 ≤ 3, so −1 ≤ x ≤ 5. " +
          "The interval is [−1, 5], drawn with filled circles at both ends and a thick segment between.",
          "1 mark for solving the modulus inequality; 1 mark for the interval; 1 mark for the diagram."),
        q(3, "How many subsets of a 10-element set contain exactly 3 elements?",
          "C(10, 3) = 10!/(3! · 7!) = (10 × 9 × 8)/(3 × 2 × 1) = 120.",
          "1 mark for the combination; 1 mark for the expansion; 1 mark for 120."),
        q(3, "Show that if A ∩ B = A ∩ C and A ∪ B = A ∪ C, then B = C.",
          "Take x ∈ B. Since A ∪ B = A ∪ C, x ∈ A ∪ C, so x ∈ A or x ∈ C. " +
          "If x ∈ C we are done. If x ∈ A, then x ∈ A and x ∈ B, so x ∈ A ∩ B = A ∩ C, giving x ∈ C. " +
          "So B ⊆ C. By the symmetric argument, C ⊆ B. Hence B = C.",
          "1 mark for the case split; 1 mark for B ⊆ C; 1 mark for the symmetry argument.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "Prove that (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B). Interpret the result in words.",
          "Let x be in the left side. Then x ∈ A − B or x ∈ B − A. " +
          "In the first case x ∈ A and x ∉ B, so x ∈ A ∪ B but x ∉ A ∩ B, giving x in the right side. " +
          "The second case is symmetric. So the left side is contained in the right. " +
          "Conversely, let x ∈ (A ∪ B) − (A ∩ B). Then x is in at least one of A, B, but not in both. " +
          "If x ∈ A and x ∉ B, then x ∈ A − B; if x ∈ B and x ∉ A, then x ∈ B − A. Either way x is in the left side. " +
          "So the sets are equal. " +
          "In words: the symmetric difference of A and B is the set of elements belonging to exactly one of them.",
          "2 marks forward; 2 marks reverse; 1 mark for the interpretation."),
        q(5, "In a class, 70% passed Mathematics, 65% passed Physics and 60% passed Chemistry. 40% passed Mathematics and Physics, 35% passed Physics and Chemistry, 30% passed Mathematics and Chemistry, and 20% passed all three. What percentage failed all three?",
          "Convert to numbers out of 100: union = 70 + 65 + 60 − 40 − 35 − 30 + 20 = 195 − 105 + 20 = 110. " +
          "This exceeds 100%, which is impossible. " +
          "So the data are inconsistent, and no valid answer exists. " +
          "The conclusion to report is that the figures cannot all be correct — a 110% union is a contradiction, not merely an unusual result.",
          "2 marks for computing the union; 2 marks for recognising the impossibility; 1 mark for stating the correct conclusion rather than a negative number."),
        q(5, "Let U = R. Find A′ for A = {x : x² − 5x + 6 > 0} and write the answer in interval notation.",
          "Factor: x² − 5x + 6 = (x − 2)(x − 3) > 0. " +
          "The product is positive outside the roots, so A = (−∞, 2) ∪ (3, ∞). " +
          "Therefore A′ = [2, 3], the closed interval between the roots.",
          "2 marks for factorising; 2 marks for A; 1 mark for the complement with correct brackets."),
        q(5, "Prove that A ⊆ B if and only if B′ ⊆ A′.",
          "Suppose A ⊆ B. Let x ∈ B′. Then x ∉ B, and since A ⊆ B, x cannot be in A either (if it were, it would be in B). So x ∈ A′. Hence B′ ⊆ A′. " +
          "Conversely, suppose B′ ⊆ A′. Let x ∈ A. If x ∉ B then x ∈ B′, which by hypothesis gives x ∈ A′, i.e. x ∉ A — a contradiction. So x ∈ B, and A ⊆ B. " +
          "The two directions together establish the equivalence.",
          "2 marks for the forward implication; 2 marks for the converse by contradiction; 1 mark for the conclusion.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "Prove the distributive law A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) and explain why both distributivity and associativity are needed to justify writing A ∪ B ∪ C without brackets.",
          "Forward: let x ∈ A ∩ (B ∪ C). Then x ∈ A and x ∈ B or C. If x ∈ B, x ∈ A ∩ B; if x ∈ C, x ∈ A ∩ C. Either way x ∈ (A ∩ B) ∪ (A ∩ C). " +
          "Reverse: let x ∈ (A ∩ B) ∪ (A ∩ C). Then x ∈ A ∩ B or x ∈ A ∩ C. In either case x ∈ A, and x ∈ B or x ∈ C, so x ∈ A and x ∈ B ∪ C. " +
          "Hence x ∈ A ∩ (B ∪ C). " +
          "The two containments give equality. " +
          "Associativity says (A ∪ B) ∪ C = A ∪ (B ∪ C), so the union of three sets does not depend on grouping; that is what licenses the unparenthesised notation. " +
          "Distributivity is a different law: it says that one operation can be pushed through the other. Without associativity you could not write A ∪ B ∪ C at all; without distributivity you could not expand expressions mixing ∪ and ∩.",
          "3 marks for the proof; 3 marks for the explanation distinguishing the two laws."),
        q(6, "In a group of 1000 people, 600 can speak Hindi, 500 can speak English, 400 can speak Bengali, 250 can speak Hindi and English, 200 can speak English and Bengali, 150 can speak Hindi and Bengali, and 100 can speak all three. Find the number who speak exactly one language and the number who speak none.",
          "All three = 100, so H&E only = 150, E&B only = 100, H&B only = 50. Exactly two = 300. " +
          "H only = 600 − 150 − 50 − 100 = 300; E only = 500 − 150 − 100 − 100 = 150; B only = 400 − 50 − 100 − 100 = 150. " +
          "Exactly one = 600. " +
          "At least one = 600 + 500 + 400 − 250 − 200 − 150 + 100 = 1500 − 600 + 100 = 1000. " +
          "None = 0. " +
          "Check: 300 + 150 + 150 + 150 + 100 + 50 + 100 = 1000. Consistent.",
          "2 marks for the 'two-only' regions; 2 marks for the 'one-only' regions; 1 mark for the union; 1 mark for the check."),
        q(6, "Prove that n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C).",
          "Apply the two-set formula to A and (B ∪ C): " +
          "n(A ∪ B ∪ C) = n(A) + n(B ∪ C) − n(A ∩ (B ∪ C)). " +
          "Now n(B ∪ C) = n(B) + n(C) − n(B ∩ C). " +
          "And A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C), so n(A ∩ (B ∪ C)) = n(A ∩ B) + n(A ∩ C) − n(A ∩ B ∩ C) by the two-set formula again. " +
          "Substituting: n(A) + n(B) + n(C) − n(B ∩ C) − n(A ∩ B) − n(A ∩ C) + n(A ∩ B ∩ C). " +
          "The terms are exactly the required expression.",
          "6 marks: 2 for the first application, 2 for the expansion of B ∪ C, 2 for the intersection expansion and the final substitution.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Define intervals of R and list all nine standard forms. " +
          "(b) If A = [−4, 2) and B = (−1, 5], find A ∪ B, A ∩ B, A − B, B − A, and A′ with U = R. " +
          "(c) Represent A ∩ B and A − B on number lines, explaining the bracket at each endpoint.",
          "(a) An interval is a connected subset of R. The forms are (a, b), [a, b], [a, b), (a, b], (a, ∞), [a, ∞), (−∞, b), (−∞, b], and (−∞, ∞) = R. " +
          "Square brackets include the endpoint; round brackets exclude it; infinity always takes a round bracket. " +
          "(b) A = [−4, 2), B = (−1, 5]. " +
          "A ∪ B = [−4, 5]: both endpoints come from A and B respectively and are included there. " +
          "A ∩ B = (−1, 2): the overlap starts just above −1 (since −1 ∉ A) and ends just below 2 (since 2 ∉ B). " +
          "A − B = [−4, −1]: the part of A not in B, with −1 included because B excludes it. " +
          "B − A = [2, 5]: the part of B not in A, with 2 included because A excludes it. " +
          "A′ = (−∞, −4) ∪ [2, ∞): −4 excluded (it is in A), 2 included (it is not). " +
          "(c) A ∩ B = (−1, 2): open circles at both ends, because neither −1 nor 2 belongs to the set. " +
          "A − B = [−4, −1]: a filled circle at −4 (included in A) and an open circle at −1 (because −1 is in B, so it is removed by the difference).",
          "(a) 4 marks. (b) 6 marks, roughly 1.2 each. (c) 2 marks for the two diagrams with bracket reasoning."),
        q(12, "(a) Explain what is meant by a proof by double containment, and why it is necessary for set equality. " +
          "(b) Prove that (A ∪ B) ∩ (A ∪ B′) = A. " +
          "(c) Prove that A ∩ (B − A) = ∅.",
          "(a) To prove X = Y, prove X ⊆ Y and Y ⊆ X. " +
          "Set equality is defined as mutual inclusion — X = Y means every element of X is in Y and vice versa — so proving those two statements is exactly proving the definition. " +
          "An argument that only establishes one direction proves only that one set is contained in the other, which is a weaker statement and does not give equality. " +
          "(b) Let x ∈ (A ∪ B) ∩ (A ∪ B′). Then x ∈ A ∪ B and x ∈ A ∪ B′. " +
          "Suppose x ∉ A. Then from x ∈ A ∪ B we get x ∈ B, and from x ∈ A ∪ B′ we get x ∈ B′. So x ∈ B ∩ B′ = ∅, a contradiction. " +
          "Therefore x ∈ A, proving the left side is contained in A. " +
          "Conversely, if x ∈ A then x ∈ A ∪ B and x ∈ A ∪ B′, so x is in their intersection. Hence A is contained in the left side. " +
          "Therefore the two sets are equal. " +
          "(c) Suppose x ∈ A ∩ (B − A). Then x ∈ A, and from x ∈ B − A we get x ∉ A. " +
          "This is a contradiction, so no element belongs to the set; it is empty.",
          "(a) 3 marks. (b) 6 marks: 3 for the left-to-right argument by contradiction, 3 for the reverse. (c) 3 marks.")
      ])
    ]
  },

  {
    level: "Moderate to challenging",
    time: "2 hours 15 minutes",
    instructions:
      "All questions are compulsory. Every proof must begin by introducing an arbitrary element. Do not prove general claims by example. " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Give an example of two sets A and B with A ∈ B.", "A = ∅, B = {∅}: the empty set is an element of the set containing it. (Also A = {1}, B = {{1}}.)", "1 mark."),
        q(1, "How many subsets of a 7-element set have an odd number of elements?", "2⁶ = 64 — exactly half of 128.", "1 mark."),
        q(1, "If A and B are disjoint, what is A ∩ B?", "∅.", "1 mark."),
        q(1, "Write A − B using only intersection and complement.", "A ∩ B′.", "1 mark."),
        q(1, "Is the set of real solutions of x² + 4 = 0 empty?", "Yes. No real number satisfies it.", "1 mark."),
        q(1, "State the absorption law for union.", "A ∪ (A ∩ B) = A.", "1 mark."),
        q(1, "If n(A) = 5, how many elements does P(P(A)) have?", "2^(2⁵) = 2³², an astronomically large but finite number.", "1 mark."),
        q(1, "Can two sets be both equal and equivalent?", "Yes. Every set is equal and equivalent to itself.", "1 mark."),
        q(1, "What is the complement of (−∞, 3) in R?", "[3, ∞).", "1 mark."),
        q(1, "Show that A ∪ ∅ = A.", "Adding the empty set contributes no new elements, so the union is A itself.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Prove that A ∩ B ⊆ A ⊆ A ∪ B.",
          "If x ∈ A ∩ B then x ∈ A and x ∈ B, so in particular x ∈ A: hence A ∩ B ⊆ A. " +
          "If x ∈ A then x is in A or B, so x ∈ A ∪ B: hence A ⊆ A ∪ B. " +
          "Chaining gives the result.",
          "1 mark for each inclusion."),
        q(2, "Find the number of subsets of {1, 2, …, 8} that contain both 1 and 8.",
          "Fix 1 and 8 as included; the remaining six elements are each free, giving 2⁶ = 64.",
          "1 mark for fixing both; 1 mark for 64."),
        q(2, "If A ⊆ B, prove that A ∩ B′ = ∅.",
          "Suppose x ∈ A ∩ B′. Then x ∈ A and x ∉ B. But A ⊆ B means every element of A is in B, so x ∈ B — a contradiction. " +
          "Hence no such x exists.",
          "1 mark for the assumption; 1 mark for the contradiction."),
        q(2, "Simplify (A ∪ B) ∩ (A ∪ B′) ∩ (A′ ∪ B).",
          "(A ∪ B) ∩ (A ∪ B′) = A ∪ (B ∩ B′) = A ∪ ∅ = A. " +
          "Then A ∩ (A′ ∪ B) = (A ∩ A′) ∪ (A ∩ B) = ∅ ∪ (A ∩ B) = A ∩ B.",
          "1 mark for the first simplification; 1 mark for the second."),
        q(2, "How many subsets of a 6-element set contain exactly 2 elements, and how many contain at most 2?",
          "Exactly 2: C(6,2) = 15. " +
          "At most 2: C(6,0) + C(6,1) + C(6,2) = 1 + 6 + 15 = 22.",
          "1 mark for 15; 1 mark for 22.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "In a survey, 60% of respondents like tea, 50% like coffee, and 30% like both. What percentage like neither, and is the data consistent?",
          "At least one = 60 + 50 − 30 = 80%. Neither = 20%. " +
          "The data are consistent: the union does not exceed 100% and every region is non-negative. " +
          "Check regions: tea only 30%, both 30%, coffee only 20% — total 80%.",
          "1 mark for the union; 1 mark for 20%; 1 mark for the consistency check."),
        q(3, "Prove that (A′ ∪ B)′ = A ∩ B′.",
          "By De Morgan's second law, (A′ ∪ B)′ = (A′)′ ∩ B′ = A ∩ B′. " +
          "The step uses the involution law (A′)′ = A.",
          "1 mark for De Morgan; 1 mark for involution; 1 mark for the result."),
        q(3, "If n(A) = 15, n(B) = 20, n(A ∪ B) = 28, find n(A − B), n(B − A) and n(A ∩ B).",
          "n(A ∩ B) = 15 + 20 − 28 = 7. " +
          "n(A − B) = 15 − 7 = 8; n(B − A) = 20 − 7 = 13. " +
          "Check: 8 + 7 + 13 = 28.",
          "1 mark for the intersection; 1 mark for each difference; third mark for the check."),
        q(3, "Show that A ∪ (B ∩ A′) = A ∪ B.",
          "A ∪ (B ∩ A′) = (A ∪ B) ∩ (A ∪ A′) by distributivity = (A ∪ B) ∩ U = A ∪ B. " +
          "The key step is A ∪ A′ = U.",
          "1 mark for distributivity; 1 mark for the complement law; 1 mark for the result."),
        q(3, "Find the number of elements in the power set of a set with 6 elements that contain at least 5 elements as subsets.",
          "Subsets of the power set that contain at least 5 elements of the original set: C(6,5) + C(6,6) = 6 + 1 = 7 such subsets of the original set. " +
          "These correspond to 7 elements of P(A).",
          "1 mark for interpreting the question; 1 mark for the combination; 1 mark for 7."),
        q(3, "Prove that if A ∩ B = ∅ then A ⊆ B′.",
          "Let x ∈ A. Since A ∩ B = ∅, x cannot also be in B — otherwise x would be in the intersection, contradicting emptiness. " +
          "So x ∉ B, i.e. x ∈ B′, and therefore A ⊆ B′.",
          "1 mark for the assumption; 1 mark for the contradiction; 1 mark for the conclusion.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "Prove that (A × B) ∩ (C × D) = (A ∩ C) × (B ∩ D), where × denotes the Cartesian product.",
          "The Cartesian product A × B is the set of ordered pairs (a, b) with a ∈ A and b ∈ B. " +
          "Let (x, y) ∈ (A × B) ∩ (C × D). Then (x, y) ∈ A × B, so x ∈ A and y ∈ B; and (x, y) ∈ C × D, so x ∈ C and y ∈ D. " +
          "Hence x ∈ A ∩ C and y ∈ B ∩ D, so (x, y) ∈ (A ∩ C) × (B ∩ D). " +
          "Conversely, if (x, y) ∈ (A ∩ C) × (B ∩ D), then x ∈ A, x ∈ C, y ∈ B, y ∈ D, so (x, y) ∈ A × B and (x, y) ∈ C × D. " +
          "Double containment gives the result.",
          "2 marks forward; 2 marks reverse; 1 mark for stating the definition of the Cartesian product."),
        q(5, "In a city, 45% read newspaper A, 40% read B, 35% read C, 20% read A and B, 15% read B and C, 10% read A and C, and 5% read all three. What percentage read exactly one newspaper, and what percentage read none?",
          "All three 5%. A&B only 15; B&C only 10; A&C only 5. Exactly two = 30%. " +
          "A only = 45 − 15 − 5 − 5 = 20; B only = 40 − 15 − 10 − 5 = 10; C only = 35 − 5 − 10 − 5 = 15. " +
          "Exactly one = 45%. " +
          "At least one = 45 + 40 + 35 − 20 − 15 − 10 + 5 = 120 − 45 + 5 = 80%. " +
          "None = 20%.",
          "2 marks for the 'only' regions; 1 mark for 45%; 1 mark for the union; 1 mark for 20%."),
        q(5, "Prove that the power set of A ∩ B is contained in the intersection of the power sets of A and B, and determine when the inclusion is strict.",
          "Let S ∈ P(A ∩ B). Then S ⊆ A ∩ B, so every element of S is in A and in B. " +
          "Hence S ⊆ A, so S ∈ P(A), and S ⊆ B, so S ∈ P(B). Therefore S ∈ P(A) ∩ P(B). " +
          "The inclusion is strict when A ≠ B: for example A = {1}, B = {2} gives P(A) ∩ P(B) = {∅}, while P(A ∩ B) = P(∅) = {∅}, so in that case they are in fact equal. " +
          "Take instead A = {1, 2}, B = {1, 3}: P(A ∩ B) = P({1}) = {∅, {1}}, while P(A) ∩ P(B) contains {1} and also ∅, and the set {1} again — both are {∅, {1}}. " +
          "A genuinely strict example needs a set that is a subset of both A and B without being a subset of their intersection — which is impossible, since a subset of both is by definition a subset of the intersection. " +
          "So in fact P(A ∩ B) = P(A) ∩ P(B) always.",
          "2 marks for the containment proof; 2 marks for attempting the strictness question; 1 mark for correctly concluding that equality holds — the honest answer is that the inclusion is never strict."),
        q(5, "Let U = {x ∈ N : x ≤ 30}. Let A be the multiples of 2 and B the multiples of 5. Find n(A ∪ B), n(A ∩ B), n(A − B) and n((A ∪ B)′).",
          "A has 15 elements (2 to 30), B has 6 (5, 10, 15, 20, 25, 30). " +
          "A ∩ B = multiples of 10 = {10, 20, 30}, so n = 3. " +
          "n(A ∪ B) = 15 + 6 − 3 = 18. " +
          "n(A − B) = 15 − 3 = 12. " +
          "n((A ∪ B)′) = 30 − 18 = 12.",
          "1 mark for each of the four counts; 1 mark for showing the intersection explicitly.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "Prove that (A ∪ B)′ = A′ ∩ B′ using only the definitions of union, intersection, complement and equality, and explain each logical step.",
          "By definition, A ∪ B = {x : x ∈ A or x ∈ B}, and the complement of a set S is {x ∈ U : x ∉ S}. " +
          "Step 1: let x ∈ (A ∪ B)′. Then x ∉ A ∪ B by the definition of complement. " +
          "Step 2: x ∉ A ∪ B means it is not the case that (x ∈ A or x ∈ B). By De Morgan's law of logic, that is equivalent to (x ∉ A and x ∉ B). " +
          "Step 3: x ∉ A means x ∈ A′; x ∉ B means x ∈ B′. So x ∈ A′ and x ∈ B′, i.e. x ∈ A′ ∩ B′. " +
          "This proves (A ∪ B)′ ⊆ A′ ∩ B′. " +
          "Step 4: conversely, let x ∈ A′ ∩ B′. Then x ∉ A and x ∉ B. " +
          "Step 5: so it is not the case that x ∈ A or x ∈ B, hence x ∉ A ∪ B, hence x ∈ (A ∪ B)′. " +
          "This proves A′ ∩ B′ ⊆ (A ∪ B)′, and double containment gives equality. " +
          "The engine of the proof is the logical De Morgan law applied to the statement 'x ∈ A or x ∈ B' — the set law and the logical law are the same statement in different notation.",
          "2 marks for the forward direction with the logical step; 2 marks for the reverse; 2 marks for naming the logical law and explaining the correspondence."),
        q(6, "In a class of 120 students, 70 study Mathematics, 60 study Physics, 50 study Chemistry, 30 study Mathematics and Physics, 25 study Physics and Chemistry, 20 study Mathematics and Chemistry, and 10 study all three. Verify whether these data are consistent, and find the number studying none.",
          "Union = 70 + 60 + 50 − 30 − 25 − 20 + 10 = 180 − 75 + 10 = 115. " +
          "Regions: all three 10; M&P only 20; P&C only 15; M&C only 10; M only 70 − 30 = 40 (that is, 70 − 20 − 10 − 10 = 30); P only 60 − 30 = 30 (60 − 20 − 15 − 10 = 15); C only 50 − 25 = 25 (50 − 10 − 15 − 10 = 15). " +
          "Careful counting: M only = 70 − 20 − 10 − 10 = 30; P only = 60 − 20 − 15 − 10 = 15; C only = 50 − 10 − 15 − 10 = 15. " +
          "Sum of regions = 30 + 15 + 15 + 20 + 15 + 10 + 10 = 115, matching the formula. " +
          "Every region is non-negative, so the data are consistent. " +
          "None = 120 − 115 = 5.",
          "2 marks for the union; 3 marks for the seven regions; 1 mark for the consistency verdict and the final answer."),
        q(6, "Explain why a set cannot contain itself, and why ∅ ⊆ ∅ but ∅ ∉ ∅. Relate this to the difference between ∈ and ⊆.",
          "The relation ∈ is membership: x ∈ S means x is one of the objects collected in S. The relation ⊆ is inclusion: A ⊆ B means every element of A is an element of B. " +
          "They are different relations, and the chapter's most common notational errors come from conflating them. " +
          "In the set theory studied at this level, no set is a member of itself: to say A ∈ A would require A to be an element of the collection A, but the elements of A are simpler objects than A, so the assertion cannot be satisfied. " +
          "∅ ⊆ ∅ holds because every element of ∅ is in ∅ — vacuously, since there are no elements to check. " +
          "∅ ∉ ∅ holds because ∅ has no elements at all, so nothing is a member of it, including ∅ itself. " +
          "In general 1 ∈ {1} is true while 1 ⊆ {1} is meaningless (a number is not a set of elements in this context), and ∅ ⊆ {1} is true while ∅ ∈ {1} is false. " +
          "The same object can be a member of one set and a subset of another; the two relations must be read separately.",
          "2 marks for the ∈ versus ⊆ distinction; 2 marks for the self-membership argument; 2 marks for the ∅ example.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Let U = R, A = {x : x² < 9} and B = {x : x ≥ 1}. Find A, B, A ∩ B, A ∪ B, A − B and B − A in interval notation. " +
          "(b) Find A′ and comment on its relationship with B − A. " +
          "(c) Verify De Morgan's second law for these sets.",
          "(a) x² < 9 means −3 < x < 3, so A = (−3, 3). B = [1, ∞). " +
          "A ∩ B = [1, 3): 1 is included (it is in B and in A), 3 is excluded (not in A). " +
          "A ∪ B = (−3, ∞): the union runs from the lower end of A upward without bound. " +
          "A − B = (−3, 1): the part of A below 1, with 1 excluded because 1 ∈ B. " +
          "B − A = [3, ∞): the part of B at or above 3. " +
          "(b) A′ = (−∞, −3] ∪ [3, ∞). " +
          "B − A = [3, ∞) is a proper subset of A′: it is the portion of the complement of A lying inside B. In general B − A = B ∩ A′, which is exactly the statement. " +
          "(c) A ∩ B = [1, 3), so (A ∩ B)′ = (−∞, 1) ∪ [3, ∞). " +
          "A′ ∪ B′: B′ = (−∞, 1), so A′ ∪ B′ = (−∞, −3] ∪ [3, ∞) ∪ (−∞, 1) = (−∞, 1) ∪ [3, ∞). " +
          "The two agree, confirming De Morgan's second law.",
          "(a) 8 marks, roughly 1.3 each with the endpoint reasoning required. (b) 2 marks. (c) 2 marks."),
        q(12, "(a) Explain the difference between a statement that is true for all sets and a statement that is true for a particular example, and why a single counterexample suffices to disprove a general claim. " +
          "(b) Decide whether each of the following is true for all sets, giving a proof or a counterexample: (i) A − (B − C) = (A − B) ∪ (A ∩ C); (ii) (A ∪ B) − B = A; (iii) A ⊆ A ∪ B. " +
          "(c) For the false statement, give the correct version.",
          "(a) A statement true for all sets must hold for every possible choice of sets; a proof with an arbitrary element establishes exactly that. " +
          "A statement true for one example says only that the example happens to satisfy it, which is why an example never proves a universal claim. " +
          "A counterexample, however, is decisive: a universal claim asserts that no counterexample exists, so exhibiting one refutes the claim completely. " +
          "This asymmetry — many examples cannot prove, one counterexample can disprove — is the logic of the whole chapter. " +
          "(b)(i) True. Prove by double containment. " +
          "Let x ∈ A − (B − C). Then x ∈ A, and x ∉ B − C. Since x ∈ A, either x ∉ B, or x ∈ B and x ∈ C. " +
          "In the first case x ∈ A − B; in the second x ∈ A ∩ C. So the left side is contained in (A − B) ∪ (A ∩ C). " +
          "Conversely, if x ∈ A − B then x ∈ A and x ∉ B, so x ∉ B − C and hence x ∈ A − (B − C). " +
          "If x ∈ A ∩ C then x ∈ A and x ∈ C, so x ∉ B − C (since being in B − C requires x ∉ C), and again x ∈ A − (B − C). " +
          "Hence equality. " +
          "(b)(ii) False. Take A = {1}, B = {1, 2}. Then A ∪ B = {1, 2} and (A ∪ B) − B = ∅, while A = {1}. The sets differ. " +
          "The correct statement is (A ∪ B) − B = A − B. " +
          "(b)(iii) True. If x ∈ A then x ∈ A or x ∈ B, so x ∈ A ∪ B. This is immediate from the definition of union. " +
          "(c) The correction for (ii) is (A ∪ B) − B = A − B, which holds because removing B from the union leaves exactly the part of A outside B.",
          "(a) 3 marks. (b) 7 marks: 3 for (i) with the proof, 2 for (ii) with the counterexample, 2 for (iii). (c) 2 marks.")
      ])
    ]
  },

  {
    level: "Mixed examination-level practice",
    time: "2 hours 15 minutes",
    instructions:
      "All questions are compulsory. This paper mixes all topics of the chapter at examination difficulty. Where a general claim is made, prove it or give a counterexample — never an example alone. " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Write the set {x ∈ Z : |x| < 3} in roster form.", "{−2, −1, 0, 1, 2}.", "1 mark."),
        q(1, "How many subsets does the empty set have?", "One — ∅ itself.", "1 mark."),
        q(1, "If A = {1, 2, 3} and B = {3, 4}, find n(A ∪ B).", "4.", "1 mark."),
        q(1, "Write (−∞, 4) ∩ (1, ∞) in interval notation.", "(1, 4).", "1 mark."),
        q(1, "State the complement law for intersection.", "A ∩ A′ = ∅.", "1 mark."),
        q(1, "Is N a subset of Z?", "Yes; every natural number is an integer.", "1 mark."),
        q(1, "How many subsets of an 8-element set contain exactly 8 elements?", "One — the set itself.", "1 mark."),
        q(1, "Give a set that is equal to its own complement.", "Only possible if U = ∅; then ∅′ = ∅. Otherwise A = A′ forces A = U and A = ∅, which is impossible unless U = ∅.", "1 mark."),
        q(1, "Simplify A ∪ (A′ ∩ B).", "A ∪ B, by distributivity and A ∪ A′ = U.", "1 mark."),
        q(1, "How many elements does P(A) have if n(A) = 0?", "1.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "If n(A − B) = 12, n(B − A) = 8 and n(A ∩ B) = 5, find n(A) and n(B).",
          "n(A) = n(A − B) + n(A ∩ B) = 12 + 5 = 17. " +
          "n(B) = 8 + 5 = 13. " +
          "n(A ∪ B) = 12 + 8 + 5 = 25.",
          "1 mark for n(A) and n(B); 1 mark for the union."),
        q(2, "Prove that A ∪ (B − A) = A ∪ B.",
          "Let x ∈ A ∪ (B − A). If x ∈ A then x ∈ A ∪ B; if x ∈ B − A then x ∈ B, so again x ∈ A ∪ B. " +
          "Conversely if x ∈ A ∪ B then either x ∈ A, or x ∈ B and x ∉ A (in which case x ∈ B − A). Either way x is in the left side.",
          "1 mark each direction."),
        q(2, "Write the solution set of x² − 4 ≤ 0 over R in interval notation.",
          "x² ≤ 4 means −2 ≤ x ≤ 2, so the solution is [−2, 2].",
          "1 mark for the inequality; 1 mark for the interval."),
        q(2, "Show that if A ⊆ B then B′ ⊆ A′.",
          "Let x ∈ B′. Then x ∉ B. If x ∈ A, then since A ⊆ B we would have x ∈ B, which is false. " +
          "Hence x ∉ A, i.e. x ∈ A′. So B′ ⊆ A′.",
          "1 mark for the assumption; 1 mark for the contradiction."),
        q(2, "How many subsets of a 5-element set contain an even number of elements?",
          "Sizes 0, 2, 4: 1 + 10 + 5 = 16. " +
          "This is half of 32, as expected.",
          "1 mark for the combination sum; 1 mark for 16.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "In a group of 40 people, 22 like cricket, 18 like football and 10 like neither. How many like both?",
          "At least one = 40 − 10 = 30. " +
          "30 = 22 + 18 − n(C ∩ F), so n(C ∩ F) = 40 − 30 = 10.",
          "1 mark for the union; 1 mark for the formula; 1 mark for 10."),
        q(3, "Prove that (A ∪ B) ∩ (A ∪ B′) = A by algebra, using the distributive and complement laws.",
          "(A ∪ B) ∩ (A ∪ B′) = A ∪ (B ∩ B′) by distributivity = A ∪ ∅ = A.",
          "1 mark for the distributive step; 1 mark for the complement law; 1 mark for the result."),
        q(3, "If U = {1, …, 12}, A = {x : x is even}, B = {x : x is a multiple of 3}, list A ∩ B and (A ∪ B)′.",
          "A = {2, 4, 6, 8, 10, 12}; B = {3, 6, 9, 12}. " +
          "A ∩ B = {6, 12}. " +
          "A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12}, so (A ∪ B)′ = {1, 5, 7, 11}.",
          "1 mark for the intersection; 1 mark for the union; 1 mark for the complement."),
        q(3, "How many subsets of {1, 2, 3, 4, 5, 6, 7} have exactly 3 elements and contain 4?",
          "Fix 4 in the subset and choose 2 more from the remaining six: C(6,2) = 15.",
          "1 mark for fixing 4; 1 mark for the combination; 1 mark for 15."),
        q(3, "Prove that A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) using element-wise reasoning.",
          "Let x ∈ A ∩ (B ∪ C). Then x ∈ A, and x ∈ B or x ∈ C. If x ∈ B then x ∈ A ∩ B; if x ∈ C then x ∈ A ∩ C. Either way x is in the union of the two intersections. " +
          "Conversely, if x ∈ (A ∩ B) ∪ (A ∩ C), then x ∈ A and x ∈ B, or x ∈ A and x ∈ C. In either case x ∈ A and x ∈ B ∪ C.",
          "2 marks forward; 1 mark reverse and conclusion."),
        q(3, "Describe the sets A = {x ∈ R : x² + 1 < 0} and B = {x ∈ Q : x² = 2} and explain why both are empty.",
          "A is empty because x² ≥ 0 for all real x, so x² + 1 ≥ 1 > 0. " +
          "B is empty because √2 is irrational — no rational number squares to 2. " +
          "Both are empty sets, but for different reasons: A is empty in R, while B is empty because the solution exists but outside Q.",
          "1 mark for A with reason; 1 mark for B with reason; 1 mark for the distinction.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "In a survey of 300 students, 150 play cricket, 120 play hockey and 90 play football. 60 play cricket and hockey, 40 play hockey and football, 30 play cricket and football, and 20 play all three. How many play exactly one game and how many play none?",
          "All three 20; C&H only 40; H&F only 20; C&F only 10. Exactly two = 70. " +
          "C only = 150 − 40 − 10 − 20 = 80; H only = 120 − 40 − 20 − 20 = 40; F only = 90 − 10 − 20 − 20 = 40. " +
          "Exactly one = 160. " +
          "At least one = 150 + 120 + 90 − 60 − 40 − 30 + 20 = 360 − 130 + 20 = 250. None = 50.",
          "2 marks for the 'only' regions; 1 mark for 160; 1 mark for the union; 1 mark for 50."),
        q(5, "Prove that (A ∩ B) ∪ (A ∩ B′) = A.",
          "Let x ∈ (A ∩ B) ∪ (A ∩ B′). Then x ∈ A ∩ B or x ∈ A ∩ B′. In either case x ∈ A. So the left side is contained in A. " +
          "Conversely, let x ∈ A. Then x ∈ B or x ∉ B. If x ∈ B then x ∈ A ∩ B; if x ∉ B then x ∈ B′ so x ∈ A ∩ B′. Either way x is in the union. " +
          "Hence equality. " +
          "This is the case-split technique, which is the discrete version of A = (A ∩ B) ∪ (A ∩ B′).",
          "2 marks forward; 2 marks for the reverse with the case split; 1 mark for the interpretation."),
        q(5, "How many subsets of a 9-element set contain more than 7 elements?",
          "Sizes 8 and 9: C(9,8) + C(9,9) = 9 + 1 = 10.",
          "1 mark for identifying the sizes; 2 marks for the combinations; 2 marks for the sum. (Accept the symmetry argument: C(9,1) + C(9,0) = 10.)"),
        q(5, "Let A = {x ∈ R : |x − 1| < 2} and B = {x ∈ R : x > 0}. Find A, B, A ∩ B and A ∪ B in interval notation.",
          "|x − 1| < 2 means −2 < x − 1 < 2, so −1 < x < 3: A = (−1, 3). " +
          "B = (0, ∞). " +
          "A ∩ B = (0, 3). " +
          "A ∪ B = (−1, ∞): since A extends below 0, the union begins at −1, and both intervals together cover everything above −1.",
          "2 marks for A; 1 mark for the intersection; 2 marks for the union with reasoning.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "Prove that for any sets A, B and C, A − (B ∩ C) = (A − B) ∪ (A − C).",
          "Let x ∈ A − (B ∩ C). Then x ∈ A and x ∉ B ∩ C. " +
          "Not being in the intersection means x is not in both B and C — i.e. x ∉ B or x ∉ C. " +
          "If x ∉ B then x ∈ A − B; if x ∉ C then x ∈ A − C. Either way x ∈ (A − B) ∪ (A − C). " +
          "Conversely, let x ∈ (A − B) ∪ (A − C). Then x ∈ A − B or x ∈ A − C. " +
          "In the first case x ∈ A and x ∉ B, so x ∉ B ∩ C; in the second x ∈ A and x ∉ C, so again x ∉ B ∩ C. " +
          "In both cases x ∈ A and x ∉ B ∩ C, so x ∈ A − (B ∩ C). " +
          "Double containment gives the result.",
          "3 marks forward; 3 marks reverse."),
        q(6, "In a college of 800 students, 400 study Mathematics, 350 study Physics, 300 study Chemistry, 180 study Mathematics and Physics, 150 study Physics and Chemistry, 120 study Mathematics and Chemistry, and 80 study all three. Find the number studying exactly two subjects and exactly one subject. Are the data consistent?",
          "All three 80; M&P only 100; P&C only 70; M&C only 40. Exactly two = 210. " +
          "M only = 400 − 100 − 40 − 80 = 180; P only = 350 − 100 − 70 − 80 = 100; C only = 300 − 40 − 70 − 80 = 110. " +
          "Exactly one = 390. " +
          "Union = 400 + 350 + 300 − 180 − 150 − 120 + 80 = 1050 − 450 + 80 = 680. " +
          "Every region is non-negative, and 390 + 210 + 80 = 680, so the data are consistent. None = 800 − 680 = 120.",
          "2 marks for the 'only' regions; 1 mark for 210; 1 mark for 390; 1 mark for the union; 1 mark for the consistency verdict."),
        q(6, "Prove that n(A ∩ B) ≤ n(A) ≤ n(A ∪ B), and give an example where both inequalities are strict.",
          "A ∩ B ⊆ A: every element of the intersection is in A, so its cardinal number cannot exceed that of A. " +
          "A ⊆ A ∪ B: every element of A is in the union, so n(A) ≤ n(A ∪ B). " +
          "For a strict example take A = {1, 2, 3} and B = {3, 4, 5}. Then n(A ∩ B) = 1, n(A) = 3, n(A ∪ B) = 5, and 1 < 3 < 5. " +
          "Equality at the left requires A ⊆ B; equality at the right requires B ⊆ A. " +
          "Both hold simultaneously only when A = B.",
          "2 marks for each inequality with its inclusion; 2 marks for the strict example and the equality conditions.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) State the ten standard properties of complements and set operations and prove any three of them. " +
          "(b) Use the laws to simplify (A ∪ B) ∩ (A ∪ B′) ∩ (A′ ∪ B). " +
          "(c) Verify your simplified answer with A = {1, 2, 3} and B = {2, 3, 4}.",
          "(a) The properties are: (1) A ∪ A = A; (2) A ∩ A = A; (3) A ∪ ∅ = A; (4) A ∩ U = A; (5) A ∪ U = U; (6) A ∩ ∅ = ∅; " +
          "(7) A ∪ A′ = U; (8) A ∩ A′ = ∅; (9) (A′)′ = A; (10) the two De Morgan laws, together with associativity, commutativity and distributivity. " +
          "Proofs chosen: " +
          "(3) If x ∈ A ∪ ∅ then x ∈ A or x ∈ ∅; the second is impossible, so x ∈ A. Conversely A ⊆ A ∪ ∅. Hence equality. " +
          "(7) Every element of A is in A ∪ A′, and every element of U is either in A or not, so U ⊆ A ∪ A′. Both containments give equality. " +
          "(8) If x ∈ A ∩ A′ then x ∈ A and x ∉ A, a contradiction, so the set is empty. " +
          "(b) (A ∪ B) ∩ (A ∪ B′) = A ∪ (B ∩ B′) = A ∪ ∅ = A. " +
          "Then A ∩ (A′ ∪ B) = (A ∩ A′) ∪ (A ∩ B) = ∅ ∪ (A ∩ B) = A ∩ B. " +
          "(c) A ∩ B = {2, 3}. " +
          "Direct check: A ∪ B = {1, 2, 3, 4}; A ∪ B′ = {1, 2, 3} ∪ {1, 5, …} — within U = {1, 2, 3, 4}, B′ = {1}, so A ∪ B′ = {1, 2, 3}. " +
          "Then {1, 2, 3, 4} ∩ {1, 2, 3} = {1, 2, 3}. " +
          "Finally {1, 2, 3} ∩ (A′ ∪ B), where A′ = {4} and A′ ∪ B = {2, 3, 4}, gives {2, 3} = A ∩ B. Confirmed.",
          "(a) 5 marks: 3 for the list, 2 for the proofs of any three. (b) 4 marks. (c) 3 marks."),
        q(12, "(a) Explain what a universal set is and why the same equation can have different solution sets in different universal sets. " +
          "(b) Solve x² − 9 = 0 in N, in Z, in Q and in R, and write each solution set. " +
          "(c) Find the complement of each solution set in its universe and comment on the pattern.",
          "(a) The universal set U is the collection of all objects under discussion in a problem. " +
          "A solution set is the set of elements of U that satisfy the equation. If U changes, the candidates change, so the solution set can change even though the equation does not. " +
          "This is why 'solve' is incomplete without a stated domain. " +
          "(b) x² = 9 gives x = ±3. " +
          "In N: {3}, because −3 is not a natural number. " +
          "In Z: {−3, 3}. " +
          "In Q: {−3, 3}, since both are rational. " +
          "In R: {−3, 3}, since both are real. " +
          "(c) Complements: in N, the complement is all natural numbers except 3; in Z, all integers except −3 and 3; and similarly for Q and R. " +
          "The pattern is that enlarging the universe can enlarge the solution set but never remove solutions — adding candidates can only add solutions, so the solution sets form a chain {3} ⊆ {−3, 3} = {−3, 3} = {−3, 3}. " +
          "The complement behaves in the opposite way: it shrinks as the universe grows, because more of the added elements may belong to the solution set.",
          "(a) 4 marks. (b) 5 marks. (c) 3 marks.")
      ])
    ]
  }
];
