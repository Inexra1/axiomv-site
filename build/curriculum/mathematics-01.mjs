export const chapter = {
  id: "mathematics-01",
  subject: "mathematics",
  title: "Sets",
  intro:
    "A set is the simplest object in mathematics and the most load-bearing. Strip away the arithmetic and almost every statement you have met — 'the solutions of this equation', 'the even numbers', 'everyone in this class who passed' — is a statement about a collection of things. Set notation exists so that you can say those things precisely, and so that arguments like 'every element of A is in B, and every element of B is in C, therefore every element of A is in C' become visible in the symbols themselves.",
  why:
    "Sets are the vocabulary the rest of Class 11 is written in. Relations and functions are defined as sets of ordered pairs. Probability is defined on a sample space, which is a set, and events are subsets. Inequalities are solved and then written as intervals, which are sets of real numbers. If the symbols here are fluent, later chapters are just new content; if they are not, later chapters become symbol-reading exercises.",
  prereq: [
    "Number systems: natural numbers, integers, rationals and reals, and the fact that irrationals like √2 fill the gaps.",
    "Basic inequalities, including drawing them on a number line.",
    "Algebraic set-builder notation of the form {x : x has property P}.",
    "Some comfort with formal definitions — the idea that 'definition' means 'this word is shorthand for exactly this condition'."
  ],
  objectives: [
    "Use roster and set-builder forms, and convert between them.",
    "Identify empty, finite, infinite, equal and equivalent sets.",
    "List and count subsets, including the power set, and use the result 2ⁿ.",
    "Work with standard number sets N, Z, Q, R and intervals, and write intervals in both notation and on a number line.",
    "Draw and interpret Venn diagrams, including for three sets.",
    "Compute unions, intersections and differences, and find complements with respect to a universal set.",
    "State and prove the standard properties of complement, including De Morgan's laws.",
    "Solve counting problems using n(A ∪ B) = n(A) + n(B) − n(A ∩ B) and its three-set extension."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Mathematics syllabus for Sets includes: sets and their representations; empty set; finite and infinite sets; equal sets; subsets; subsets of a set of real numbers especially intervals (with notations); universal set; Venn diagrams; union and intersection of sets; difference of sets; complement of a set; properties of complement. " +
    "Note that the current syllabus does not list 'power set' or the formula for the number of subsets as a named topic, although both follow immediately from subsets and appear in most textbook exercises. They are included here and labelled as an extension, so you can use them without assuming they will carry marks.",
  readMinutes: 30,

  sections: [
    {
      id: "sets-and-representation",
      topic: "Sets and their representations",
      title: "Sets and their representation",
      body: `
A **set** is a well-defined collection of distinct objects. The phrase doing the work is *well-defined*: given any object, it must be possible to decide, without argument, whether it belongs.

- "The set of vowels in the English alphabet" is a set: {a, e, i, o, u}.
- "The set of tall students in a class" is **not** a set, because "tall" has no cut-off. One student's tall is another's average.
- "The set of excellent mathematicians" is not a set. "The set of prime numbers less than 20" is.

The objects in a set are its **elements** or **members**. We write a ∈ A for "a is an element of A" and a ∉ A for "a is not an element of A".

## Three ways to write a set
**Roster (tabular) form** lists every element between braces.

= A = {2, 4, 6, 8}

Order does not matter and repetition is not allowed: {2, 4, 6, 8} = {8, 6, 4, 2} = {2, 2, 4, 6, 8}. A set is determined by *which* objects belong, not by how you arrange or repeat them.

**Set-builder (rule) form** states the property that decides membership.

= A = {x : x is an even natural number less than 10}

Read the colon as "such that". The variable before the colon ranges over some understood universe, and the condition after the colon decides membership.

**Descriptive form** uses words, as above. It is the weakest of the three because it depends on the reader, and in an examination you should convert it to roster or set-builder form before working with it.

## Converting between the forms
> Write B = {x : x ∈ Z, −3 < x ≤ 4} in roster form.

The integers strictly greater than −3 and at most 4 are −2, −1, 0, 1, 2, 3, 4. So B = {−2, −1, 0, 1, 2, 3, 4}.

> Write C = {5, 10, 15, 20, 25} in set-builder form.

Every element is a multiple of 5, from 5 to 25. So C = {x : x = 5n, n ∈ N, 1 ≤ n ≤ 5}, or simply {5n : n ∈ N, n ≤ 5}.

The colon and the restriction on n both matter. Writing {x : x = 5n} alone would include negatives and infinitely many values.

## Two notation conventions worth fixing now
**The vertical bar and the colon mean the same thing**: {x | x > 0} = {x : x > 0}.

**Braces are not brackets.** {2, 3} is a set with two elements. (2, 3) is an open interval or an ordered pair — a different object entirely. Confusing them is the most common notational error in the chapter.

## Cardinal number
The number of distinct elements in a finite set A is its **cardinal number**, written n(A). For A = {2, 4, 6, 8}, n(A) = 4. The cardinal number of the empty set is zero; the cardinal number of an infinite set is not a natural number at all.
`
    },
    {
      id: "types",
      topic: "Empty, finite, infinite, equal and equivalent sets",
      title: "Empty, finite, infinite, equal and equivalent sets",
      body: `
## The empty set
The **empty set** is the set with no elements, written ∅ or {}. It is not nothing — it is a set, and it is a subset of every set.

>> **A trap worth naming.** {∅} is not the empty set. It is a set containing one element, and that element happens to be the empty set. So n({∅}) = 1 while n(∅) = 0. Similarly {0} is not empty: it contains the number zero.

Some sets that look non-empty are empty. Consider {x ∈ R : x² + 1 = 0}. No real number squares to −1, so this set is ∅. The equation has solutions, but not in R — which is exactly why complex numbers were invented.

## Finite and infinite sets
A set is **finite** if it has a definite number of elements that can in principle be counted. Otherwise it is **infinite**.

- A = {x ∈ N : x < 100} is finite, with 99 elements.
- B = {x ∈ N : x > 100} is infinite.
- C = {x ∈ R : 0 < x < 1} is infinite, even though it is "bounded". There are infinitely many real numbers between any two distinct reals.

The last example matters: bounded does not mean finite. The interval (0, 1) contains more numbers than the set of all natural numbers.

## Equal sets
Two sets are **equal** if they contain exactly the same elements.

= A = B means every element of A is in B, and every element of B is in A

Order and repetition are irrelevant. {1, 2, 3} = {3, 1, 2} = {1, 1, 2, 3}. And equal sets must have the same cardinal number, though the converse fails.

## Equivalent sets
Two finite sets are **equivalent** if they have the same cardinal number, regardless of what the elements are.

= A = {1, 2, 3} and B = {a, b, c} are equivalent: n(A) = n(B) = 3, but A ≠ B

>>> Equal implies equivalent (for finite sets), but equivalent does not imply equal. This one-directional relationship is a favourite examination point.

## Singleton sets
A set with exactly one element is a **singleton**: {7} is a singleton, and so is {∅}. Note again that 7 ≠ {7}: the number and the set containing it are different objects, just as a box is not the thing inside it.
`
    },
    {
      id: "subsets",
      topic: "Subsets, intervals and the power set",
      title: "Subsets, intervals and the power set",
      body: `
## Subsets
A is a **subset** of B if every element of A is an element of B.

= A ⊆ B means: x ∈ A ⟹ x ∈ B

If A ⊆ B but A ≠ B, then A is a **proper subset** of B, written A ⊂ B.

Every set is a subset of itself, and the empty set is a subset of every set. These two facts are not conventions to memorise but consequences of the definition: "every element of ∅ is in B" is true because there are no elements of ∅ to check. A statement about all elements of an empty set is vacuously true.

## The number of subsets
A set with n elements has **2ⁿ subsets**.

Why: for each of the n elements, a subset either includes it or does not — two independent choices per element. That gives 2 × 2 × … × 2 (n times) = 2ⁿ.

> A = {1, 2, 3} has 2³ = 8 subsets: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.

Of these, 2ⁿ − 1 are proper subsets (all except A itself), and 2ⁿ − 2 are non-trivial proper subsets (excluding also ∅).

## Power set
>> **Extension.** The current CBSE syllabus does not list power set as a named topic, but it follows directly from subsets and appears in textbook exercises.

The **power set** P(A) is the set of all subsets of A.

= P({1, 2}) = {∅, {1}, {2}, {1, 2}}, and n(P(A)) = 2² = 4

P(A) is a set whose elements are themselves sets, which is why the braces nest. If A has n elements, n(P(A)) = 2ⁿ.

## Subsets of R: intervals
The syllabus specifically asks for subsets of the set of real numbers, "especially intervals". An **interval** is a connected piece of the real line.

| Notation | Set-builder form | Description |
| (a, b) | {x : a < x < b} | open: neither endpoint included |
| [a, b] | {x : a ≤ x ≤ b} | closed: both endpoints included |
| [a, b) | {x : a ≤ x < b} | half-open |
| (a, b] | {x : a < x ≤ b} | half-open |
| (a, ∞) | {x : x > a} | unbounded above, open at a |
| [a, ∞) | {x : x ≥ a} | unbounded above, closed at a |
| (−∞, b) | {x : x < b} | unbounded below |
| (−∞, ∞) | R | the whole real line |

>>> ∞ is never enclosed in a square bracket, because infinity is not a number and cannot be "reached" or included. Writing [a, ∞] is an error, not a stylistic choice.

## Drawing intervals
On a number line, a **filled** circle means the endpoint is included and an **open** circle means it is excluded. So [−2, 3) is drawn as a solid dot at −2, an open circle at 3, and a thick line between them.

## Comparing intervals with inequalities
The interval notation is just a compact way of writing an inequality, and converting between them is a skill you will need in Linear Inequalities (Chapter 5). If you are ever unsure which bracket to use, write the inequality first and read the brackets off it.

{{deriv:subset-count}}`
    },
    {
      id: "universal-venn",
      topic: "Universal set and Venn diagrams",
      title: "Universal set and Venn diagrams",
      body: `
{{figure:venn-basic}}
## Universal set
The **universal set** U is the set of all objects under discussion in a particular problem. It is not "everything in the universe" — it is the context you have chosen, and it changes from problem to problem.

- For a problem about students, U might be all students in the school.
- For a problem about integers, U = Z.
- For the solutions of x² = 4 in U = N, the answer is {2}; in U = Z it is {−2, 2}; in U = R it is {−2, 2}; in U = C it is {−2, 2}.

>>> The same equation has different solution sets in different universal sets. A solution is only a solution *within* an agreed universe — which is why "solve x² = 4" is an incomplete question until the domain is stated.

Everything in the problem is a subset of U, and the complement is always taken with respect to U.

## Venn diagrams
A **Venn diagram** represents sets as regions inside a rectangle, with the rectangle standing for U. A set is drawn as a closed curve (usually a circle), and the region inside the curve is the set.

| Region | Meaning |
| Inside A only | elements of A that are not in B |
| Inside B only | elements of B that are not in A |
| Inside both | A ∩ B |
| Inside neither | (A ∪ B)′, the complement of the union |
| The whole rectangle | U |

## Using a Venn diagram to solve a counting problem
The standard technique: fill in the innermost region first, then work outward, and check that every region is non-negative and that the total is n(U).

> In a class of 40, 25 study Physics, 20 study Chemistry and 8 study both. How many study neither?

Both = 8. Physics only = 25 − 8 = 17. Chemistry only = 20 − 8 = 12. At least one = 17 + 8 + 12 = 37. Neither = 40 − 37 = 3.

The subtraction of the intersection is not an arbitrary rule — it corrects for the double counting of the 8 students who were counted in both totals.

## What Venn diagrams cannot do
A Venn diagram is a proof technique only when it is used to exhibit a specific counterexample. Two circles can show you that A ∩ B is empty in one case; they cannot show you that A ∩ B is empty for *all* sets A and B. General claims about sets need element-wise arguments: take an arbitrary x, assume x is in one side, and deduce it is in the other. The diagram is a scaffold for intuition, not a substitute for proof.
`
    },
    {
      id: "operations",
      topic: "Union, intersection and difference",
      title: "Union, intersection and difference of sets",
      body: `
{{figure:union-intersection}}
## Union
The **union** of A and B is the set of elements in A, or in B, or in both.

= A ∪ B = {x : x ∈ A or x ∈ B}

The word "or" here is inclusive: an element in both sets is in the union. This is the mathematical convention and it differs from the everyday exclusive "or" ("tea or coffee" usually means one, not both).

## Intersection
The **intersection** is the set of elements in both.

= A ∩ B = {x : x ∈ A and x ∈ B}

If A ∩ B = ∅, the sets are **disjoint**: they have no elements in common. Disjoint sets are not "unrelated" — the set of even numbers and the set of odd numbers are disjoint but intimately connected.

## Difference
The **difference** A − B (also written A \\ B) is the set of elements in A that are not in B.

= A − B = {x : x ∈ A and x ∉ B}

Difference is **not** symmetric. With A = {1, 2, 3, 4} and B = {3, 4, 5}:
- A − B = {1, 2}
- B − A = {5}

These are different sets, so A − B ≠ B − A in general.

## Worked example with all three operations
A = {1, 2, 3, 4, 5}, B = {3, 4, 5, 6, 7}, U = {1, 2, …, 10}.

= A ∪ B = {1, 2, 3, 4, 5, 6, 7}
= A ∩ B = {3, 4, 5}
= A − B = {1, 2}
= B − A = {6, 7}
= (A ∪ B)′ = {8, 9, 10}
= A′ ∩ B′ = {6, 7, 8, 9, 10} ∩ {1, 2, 8, 9, 10} = {8, 9, 10}

The last two agree — that is De Morgan's law at work, which Section 7 proves.

## Algebraic properties
| Property | Union | Intersection |
| Commutative | A ∪ B = B ∪ A | A ∩ B = B ∩ A |
| Associative | (A ∪ B) ∪ C = A ∪ (B ∪ C) | (A ∩ B) ∩ C = A ∩ (B ∩ C) |
| Idempotent | A ∪ A = A | A ∩ A = A |
| Identity | A ∪ ∅ = A | A ∩ U = A |
| Domination | A ∪ U = U | A ∩ ∅ = ∅ |
| Distributive | A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) | A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) |

The distributive laws are worth checking with a Venn diagram once, because the symmetry between them is the reason set algebra looks so much like ordinary algebra — except that here ∪ and ∩ each distribute over the other. In ordinary arithmetic, multiplication distributes over addition but addition does not distribute over multiplication. That difference is real and worth remembering.

## Counting with two sets
= n(A ∪ B) = n(A) + n(B) − n(A ∩ B)

For disjoint sets this reduces to n(A ∪ B) = n(A) + n(B). The general form subtracts the double-counted elements once.

For three sets the extension is:

= n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(C ∩ A) + n(A ∩ B ∩ C)

The final plus sign is not a mistake: elements in all three were added three times and subtracted three times, so they must be added back once.
`
    },
    {
      id: "complement",
      topic: "Complement of a set",
      title: "Complement of a set and its properties",
      body: `
{{figure:complement}}
{{figure:de-morgan}}
The **complement** of A, written A′ or Aᶜ, is the set of elements of U that are not in A.

= A′ = {x ∈ U : x ∉ A}

The complement depends on U. If U = {1, 2, 3, 4, 5} and A = {1, 2}, then A′ = {3, 4, 5}. If instead U = {1, 2, 3}, the same A has A′ = {3}. A complement without a stated universal set is not defined.

## The standard properties
| Property | Statement |
| Complement law | A ∪ A′ = U and A ∩ A′ = ∅ |
| Involution | (A′)′ = A |
| De Morgan I | (A ∪ B)′ = A′ ∩ B′ |
| De Morgan II | (A ∩ B)′ = A′ ∪ B′ |
| Empty and universal | ∅′ = U and U′ = ∅ |
| Difference as intersection | A − B = A ∩ B′ |

The last identity is quietly useful: it turns every difference into an intersection, so any result about intersections can be applied to differences.

## Proving De Morgan's first law
To show two sets are equal, show each is contained in the other.

**Step 1: (A ∪ B)′ ⊆ A′ ∩ B′.**
Let x ∈ (A ∪ B)′. Then x ∈ U and x ∉ A ∪ B. Since x is not in the union, it is in neither A nor B, so x ∉ A and x ∉ B. Therefore x ∈ A′ and x ∈ B′, hence x ∈ A′ ∩ B′.

**Step 2: A′ ∩ B′ ⊆ (A ∪ B)′.**
Let x ∈ A′ ∩ B′. Then x ∈ A′ and x ∈ B′, so x ∉ A and x ∉ B. Therefore x is not in A or B, i.e. x ∉ A ∪ B, so x ∈ (A ∪ B)′.

Since each set is contained in the other, they are equal.

>>> **The structure of a set-equality proof** is worth memorising: take an arbitrary element of the left side, derive that it lies in the right side; then do the reverse. "Arbitrary element" means you may assume nothing about x except the membership you were given. This is the same template used throughout the chapter, and later in relations and functions.

## A common error
(A ∪ B)′ is not A′ ∪ B′. With A = {1}, B = {2}, U = {1, 2, 3}: (A ∪ B)′ = {3}, while A′ ∪ B′ = {2, 3} ∪ {1, 3} = {1, 2, 3}. The complement of a union is the *intersection* of complements — the operation swaps, which is exactly what De Morgan's laws say.

{{deriv:de-morgan-proof}}`
    },
    {
      id: "counting",
      topic: "Counting with sets",
      title: "Counting problems with sets",
      body: `
Most examination questions in this chapter are counting questions wearing set notation. The reliable method is: identify the sets, write the formula, and fill a Venn diagram from the inside out.

## Two sets
= n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
= n(A − B) = n(A) − n(A ∩ B)
= n(only one) = n(A) + n(B) − 2n(A ∩ B)

## Three sets
= n(A ∪ B ∪ C) = Σn(A) − Σn(pairwise intersections) + n(A ∩ B ∩ C)

and the region counts:

= n(A only) = n(A) − n(A ∩ B) − n(A ∩ C) + n(A ∩ B ∩ C)

The plus at the end is because the triple intersection was subtracted twice too often when you removed the pairwise overlaps from A.

## Method: inside out
1. Put n(A ∩ B ∩ C) in the centre.
2. Subtract it from each pairwise intersection to get the "two-only" regions.
3. Subtract the pairwise and triple values from each single set to get the "only" regions.
4. Add all regions for the union; subtract from n(U) for the complement.
5. Check that every region is non-negative. A negative region means the data are inconsistent, which is a real possibility in a badly posed question.

## A worked survey
> In a survey of 100 people, 45 read newspaper A, 40 read B, 35 read C, 20 read A and B, 15 read B and C, 10 read A and C, and 5 read all three.

Centre (all three) = 5.
A and B only = 20 − 5 = 15. B and C only = 15 − 5 = 10. A and C only = 10 − 5 = 5.
A only = 45 − 15 − 5 − 5 = 20. B only = 40 − 15 − 10 − 5 = 10. C only = 35 − 5 − 10 − 5 = 15.
At least one = 20 + 10 + 15 + 15 + 10 + 5 + 5 = 80.
None = 100 − 80 = 20.

Check: 45 + 40 + 35 = 120 counts every membership; 120 − (20 + 15 + 10) + 5 = 80, matching. Two independent routes giving the same answer is the best evidence you have done it correctly.

>>> **The (A ∩ B) trap.** "20 read A and B" may or may not include the 5 who read all three. In the standard convention it does: A ∩ B is the set of people in both, which includes those in C as well. If a question means "exactly A and B, but not C", it must say so. When the wording is ambiguous, state the convention you are using — that is what a marker rewards.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Roster to set-builder and back
Q: Write A = {x : x ∈ Z, −4 ≤ x < 2} in roster form, and B = {−3, −1, 1, 3, 5} in set-builder form.
S: The integers from −4 up to but not including 2 are −4, −3, −2, −1, 0, 1.
S: For B, each element is an odd integer from −3 to 5, i.e. of the form 2n − 1 with n = −1, 0, 1, 2, 3.
A: A = {−4, −3, −2, −1, 0, 1}; B = {2n − 1 : n ∈ Z, −1 ≤ n ≤ 3}.
C: In B the restriction on n is essential; without it the set-builder form would describe infinitely many odd numbers.
\`\`\`

\`\`\`ex
Example 2 · Equal or equivalent?
Q: A = {1, 2, 3, 4}, B = {x : x ∈ N, x < 5}, C = {a, b, c, d}. Which pairs are equal and which are equivalent?
S: B in roster form is {1, 2, 3, 4}, so A = B — the same elements.
S: n(A) = n(B) = n(C) = 4, so all three are equivalent.
S: But C ≠ A because a, b, c, d are not 1, 2, 3, 4.
A: A = B; A and C are equivalent but not equal; all three are mutually equivalent.
C: Equality requires identical elements; equivalence only requires equal cardinal numbers.
\`\`\`

\`\`\`ex
Example 3 · Counting subsets
Q: How many subsets does A = {a, b, c, d, e} have? How many are proper, and how many contain a?
S: n(A) = 5, so the number of subsets is 2⁵ = 32.
S: Proper subsets = 32 − 1 = 31 (excluding A itself).
S: Subsets containing a: the element a is fixed in, and the other four are each either in or out, giving 2⁴ = 16.
A: 32 subsets, 31 proper, 16 containing a.
C: The "containing a" count is a useful technique — fix the compulsory element, then choose freely among the rest.
\`\`\`

\`\`\`ex
Example 4 · Operations with a universal set
Q: With U = {1, 2, …, 12}, A = {2, 4, 6, 8, 10}, B = {3, 6, 9, 12}, find A ∪ B, A ∩ B, A − B, B − A, (A ∪ B)′ and A′ ∩ B′.
S: A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12}.
S: A ∩ B = {6}.
S: A − B = {2, 4, 8, 10}; B − A = {3, 9, 12}.
S: (A ∪ B)′ = {1, 5, 7, 11}.
S: A′ = {1, 3, 5, 7, 9, 11, 12}; B′ = {1, 2, 4, 5, 7, 8, 10, 11}; so A′ ∩ B′ = {1, 5, 7, 11}.
A: As listed; note (A ∪ B)′ = A′ ∩ B′, confirming De Morgan's first law.
C: The agreement of the last two rows is a check, not a coincidence.
\`\`\`

\`\`\`ex
Example 5 · Two-set counting
Q: In a class of 50 students, 30 play cricket, 25 play football and 12 play both. How many play at least one game, and how many play neither?
S: n(C ∪ F) = 30 + 25 − 12 = 43.
S: Neither = 50 − 43 = 7.
A: 43 play at least one; 7 play neither.
C: The 12 are counted twice in 30 + 25, hence the subtraction. Without it you would get 55, which exceeds the class size — an immediate signal of error.
\`\`\`

\`\`\`ex
Example 6 · Three-set counting
Q: In a survey of 120 students, 60 like Maths, 50 like Physics, 40 like Chemistry, 25 like Maths and Physics, 20 like Physics and Chemistry, 15 like Maths and Chemistry, and 10 like all three. How many like at least one subject, and how many like none?
S: Use the three-set formula: 60 + 50 + 40 − 25 − 20 − 15 + 10 = 150 − 60 + 10 = 100.
S: None = 120 − 100 = 20.
S: Check by regions: all three 10; M&P only 15; P&C only 10; M&C only 5; M only 60 − 15 − 5 − 10 = 30; P only 50 − 15 − 10 − 10 = 15; C only 40 − 5 − 10 − 10 = 15. Sum = 10 + 15 + 10 + 5 + 30 + 15 + 15 = 100.
A: 100 like at least one; 20 like none.
C: Two methods agree, and every region is non-negative, so the data are consistent.
\`\`\`

\`\`\`ex
Example 7 · Proving a distributive law
Q: Prove that A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
S: First, let x ∈ A ∩ (B ∪ C). Then x ∈ A and x ∈ B ∪ C, so x ∈ B or x ∈ C. If x ∈ B then x ∈ A ∩ B; if x ∈ C then x ∈ A ∩ C. Either way x ∈ (A ∩ B) ∪ (A ∩ C). So the left side is contained in the right.
S: Conversely, let x ∈ (A ∩ B) ∪ (A ∩ C). Then x ∈ A ∩ B or x ∈ A ∩ C. In the first case x ∈ A and x ∈ B ⊆ B ∪ C. In the second, x ∈ A and x ∈ C ⊆ B ∪ C. In both cases x ∈ A and x ∈ B ∪ C, so x ∈ A ∩ (B ∪ C).
A: Each side is contained in the other, so the sets are equal.
C: The structure is the standard double-containment proof, exactly as used for De Morgan's laws.
\`\`\`

\`\`\`ex
Example 8 · Solving an interval inequality and writing the answer as a set
Q: Solve 3x − 5 < 7, given x ∈ N, and write the solution set in roster form. Then solve the same inequality over R.
S: 3x < 12, so x < 4.
S: Over N (taking N = {1, 2, 3, …}), the solution set is {1, 2, 3}.
S: Over R, the solution set is (−∞, 4).
A: {1, 2, 3} if x ∈ N; (−∞, 4) if x ∈ R.
C: Same inequality, different universes, different solution sets — the point made in Section 4.
\`\`\`
`
    }
  ],

  formulas: [
    ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B)", "Two-set counting; subtract the intersection once."],
    ["n(A ∪ B ∪ C) = Σn(A) − Σn(pairs) + n(A ∩ B ∩ C)", "Three-set counting; add the triple back once."],
    ["n(A − B) = n(A) − n(A ∩ B)", "Elements of A outside B."],
    ["number of subsets = 2ⁿ", "n elements, each independently in or out."],
    ["number of proper subsets = 2ⁿ − 1", "All subsets except the set itself."],
    ["A − B = A ∩ B′", "Difference expressed as an intersection."],
    ["(A ∪ B)′ = A′ ∩ B′", "De Morgan's first law."],
    ["(A ∩ B)′ = A′ ∪ B′", "De Morgan's second law."],
    ["A ∪ A′ = U, A ∩ A′ = ∅", "Complement laws."],
    ["[a, b] = {x : a ≤ x ≤ b}", "Closed interval; both endpoints included."],
    ["(a, b) = {x : a < x < b}", "Open interval; neither endpoint included."]
  ],

  mistakes: [
    "Writing [a, ∞] — infinity is never included, so the bracket must be round.",
    "Confusing {∅} with ∅, or {0} with ∅.",
    "Assuming A − B = B − A. Difference is not symmetric.",
    "Treating 'or' in A ∪ B as exclusive, so that elements in both sets are dropped.",
    "Forgetting to subtract n(A ∩ B) in n(A ∪ B), giving a total larger than n(U).",
    "In three-set problems, using n(A ∩ B) as 'A and B only' when it includes the triple overlap.",
    "Proving a set equality by example or diagram alone, instead of double containment.",
    "Writing (A ∪ B)′ = A′ ∪ B′, which swaps the wrong way.",
    "Omitting the universal set when taking a complement, so the complement is undefined."
  ],

  summary: [
    "A set is a well-defined collection of distinct objects; it can be written in roster or set-builder form.",
    "The empty set ∅ has no elements and is a subset of every set; {∅} is not empty.",
    "Two sets are equal if they have exactly the same elements; they are equivalent if they have the same cardinal number.",
    "A set with n elements has 2ⁿ subsets, of which 2ⁿ − 1 are proper.",
    "Intervals are special subsets of R, written with round brackets for excluded endpoints and square brackets for included ones.",
    "The universal set is the context of the problem, and complements are always taken relative to it.",
    "Union, intersection and difference are defined by 'or', 'and' and 'and not' respectively.",
    "n(A ∪ B) = n(A) + n(B) − n(A ∩ B); the three-set version alternates addition and subtraction and ends with a plus.",
    "De Morgan's laws swap ∪ and ∩ when the complement is taken, and are proved by double containment.",
    "A Venn diagram is a tool for intuition and counterexample, not a proof of a general statement."
  ],

  quiz: [
    {
      q: "Which of the following is the empty set?",
      options: ["{0}", "{∅}", "{x ∈ R : x² = −1}", "{x ∈ R : x² = 1}"],
      correct: 2,
      why: "No real number squares to a negative number, so {x ∈ R : x² = −1} has no elements. {0} contains zero, {∅} contains the empty set as its single element, and {x ∈ R : x² = 1} is {−1, 1}."
    },
    {
      q: "A set has 5 elements. How many proper subsets does it have?",
      options: ["31", "32", "30", "25"],
      correct: 0,
      why: "There are 2⁵ = 32 subsets in total. Proper subsets exclude the set itself, leaving 32 − 1 = 31. (Excluding ∅ as well would give 30, but ∅ is a proper subset.)"
    },
    {
      q: "If n(A) = 20, n(B) = 15 and n(A ∩ B) = 5, what is n(A ∪ B)?",
      options: ["40", "35", "30", "25"],
      correct: 2,
      why: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 20 + 15 − 5 = 30. Adding without subtracting the intersection would double-count the five shared elements."
    },
    {
      q: "Which statement is always true?",
      options: ["A − B = B − A", "(A ∪ B)′ = A′ ∪ B′", "(A ∪ B)′ = A′ ∩ B′", "A ∪ B = A ∩ B"],
      correct: 2,
      why: "De Morgan's first law: the complement of a union is the intersection of the complements. The operation swaps, which is exactly why the second option is wrong. Difference is not symmetric, and union equals intersection only in the special case A = B."
    },
    {
      q: "In a class of 40, 25 like tea, 20 like coffee and 10 like both. How many like neither?",
      options: ["5", "10", "15", "0"],
      correct: 0,
      why: "At least one = 25 + 20 − 10 = 35. Neither = 40 − 35 = 5. Checking the regions: tea only 15, coffee only 10, both 10, total 35, leaving 5 outside."
    }
  ]
};
