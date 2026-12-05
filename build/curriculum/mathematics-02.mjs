export const chapter = {
  id: "mathematics-02",
  subject: "mathematics",
  title: "Relations and Functions",
  intro:
    "A set on its own is inert: it has members and nothing else. Mathematics becomes useful the moment there are relationships between members — this number is twice that one, this student is in that section, this input produces that output. A relation is the formal version of that idea, a set of links between two sets, and a function is the special case where no link is ambiguous: every input has exactly one output. Almost every graph you have ever drawn is the picture of a relation, and almost every formula you have ever used is a function.",
  why:
    "This chapter rewrites ideas you already use informally in a notation you will use for three more years. Domain and range, which you have met as 'what x can be' and 'what y comes out', become conditions to be solved rather than looked at. The inverse trigonometric functions of Class 12 are inverse functions. Limits and derivatives, later this year, are defined by what a function does near a point, which requires you to know exactly what a function is. And the terminology — image, pre-image, one-one, onto, bijective — is the language in which counting, probability and coordinate geometry are all phrased.",
  prereq: [
    "Set notation from Chapter 1: roster and set-builder form, subsets, unions and intervals.",
    "Solving linear and quadratic inequalities, and writing the answers as intervals.",
    "The idea of a coordinate pair (x, y) and of plotting points in the plane.",
    "Basic algebra: factorising quadratics and knowing when a denominator is zero."
  ],
  objectives: [
    "Form Cartesian products and count their elements.",
    "Recognise a relation as a subset of a Cartesian product and describe it in roster, set-builder and arrow form.",
    "Find the domain, co-domain and range of a relation.",
    "Decide whether a relation is a function, using both the definition and the vertical-line test.",
    "Find the domain and range of standard real functions, including rational, modulus, signum, exponential, logarithmic and greatest-integer functions.",
    "Sketch the standard graphs and read domain and range from the sketch.",
    "Classify functions as one-one, onto or bijective and justify the classification algebraically.",
    "Combine functions by addition, subtraction, multiplication, division and composition, stating the domain of each combination."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Mathematics syllabus lists: ordered pairs; Cartesian product of sets (in terms of ordered pairs); number of elements in the Cartesian product of two finite sets; Cartesian product of the set of reals with itself up to R × R × R; definition of relation, pictorial representation, domain, co-domain and range of a relation; functions as a special type of relation, pictorial representation of a function; domain, co-domain and range of real-valued functions; constant, identity, polynomial, rational, modulus, signum, exponential, logarithmic and greatest-integer functions with their graphs; sum, difference, product and quotient of functions. " +
    "Two points are worth flagging. First, the syllabus names the algebraic operations on functions but does not name composition; composition is nevertheless the operation that makes inverse functions possible, so it is developed here and labelled as extension material where it goes beyond the named list. Second, the syllabus asks for graphs of the standard functions, so sketches are part of the examinable content, not decoration.",
  readMinutes: 34,

  sections: [
    {
      id: "cartesian",
      topic: "Ordered pairs and Cartesian products",
      title: "Ordered pairs and Cartesian products",
      body: `
An **ordered pair** (a, b) is a pair of objects in which the order matters: (a, b) = (c, d) exactly when a = c and b = d. The set {a, b} is different — it does not know which element came first. This distinction is the whole reason relations can be described by coordinates.

## The definition

Given two non-empty sets A and B, the **Cartesian product** A × B is the set of all ordered pairs whose first entry comes from A and whose second comes from B.

= A × B = {(a, b) : a ∈ A, b ∈ B}

Read the symbol as "A cross B". Some textbooks write A × B = {(a, b) | a ∈ A, b ∈ B}; the vertical bar and the colon mean the same thing.

> Let A = {1, 2} and B = {x, y, z}. Then A × B = {(1, x), (1, y), (1, z), (2, x), (2, y), (2, z)}.

Three things to notice in that list.

- Every element of A appears with every element of B, so no combination is missed.
- A × B has 6 elements, and 6 = 2 × 3 = n(A) × n(B).
- B × A is a different set: it contains (x, 1), not (1, x). Cartesian product is **not commutative**.

## Counting elements

If A and B are finite with n(A) = p and n(B) = q, then n(A × B) = pq. The reason is the multiplication principle: p choices for the first entry, and for each of them q independent choices for the second.

The rule extends. For three sets, n(A × B × C) = n(A) n(B) n(C), where an element of A × B × C is an ordered triple (a, b, c).

> A has 3 elements and B has 4. Then n(A × B) = 12, n(B × A) = 12, and n((A × B) × A) = 12 × 3 = 36.

## Cartesian product of R with itself

The most important product in this chapter is R × R, the set of all ordered pairs of real numbers. It is the plane: each pair (x, y) is a point with x measured horizontally and y vertically. R × R is written R².

= R × R = {(x, y) : x, y ∈ R}

R × R × R = R³ is the set of ordered triples (x, y, z) — three-dimensional space. Every point in space is one element of R³.

>> **Careful with the notation.** R × R is a set of points, not a pair of intervals. Writing R × R = (−∞, ∞) × (−∞, ∞) is correct and sometimes helpful, but R × R is not an interval and has no smallest or largest element.

## A product can be drawn

If A and B are small finite sets, A × B can be drawn as a grid: A × B = {(1, 2), (1, 3), (2, 2)} appears as dots at coordinates (1, 2), (1, 3) and (2, 2) in the plane. This is why the product of number sets and the graph of a relation look like the same object — because they are.

## When one set is empty

If either A or B is empty then A × B = ∅, since no ordered pair can be formed. A × ∅ = ∅ = ∅ × B. The identity A × (B ∪ C) = (A × B) ∪ (A × C) also holds, and is worth proving by showing that each side contains the other's elements — the same double-containment technique you used for sets.
`
    },
    {
      id: "relations",
      topic: "Relations, domain, co-domain and range",
      title: "Relations, and the three sets attached to one",
      body: `
{{figure:relation-types}}
A **relation** from A to B is any subset of A × B. That is the entire definition: pick some of the arrows between the two sets, and you have a relation. This deliberately loose definition is what lets the same object describe "is less than" on numbers, "is a sibling of" on people, and "is the capital of" on places.

= R ⊆ A × B, and we write a R b when (a, b) ∈ R

## Four ways to present a relation

1. **Roster form**: R = {(1, 2), (2, 4), (3, 6)} from A = {1, 2, 3} to B = {2, 4, 6, 8}.
2. **Set-builder form**: R = {(a, b) : b = 2a, a ∈ A, b ∈ B}.
3. **Arrow diagram**: one arrow from a to b for each pair (a, b) in R. This is the clearest form for checking whether a relation is a function.
4. **Graph**: plot each pair as a point in the plane. For R on R this becomes a curve.

## Domain, co-domain and range

These three words are constantly confused, and the confusion costs marks because the question usually asks for exactly one of them.

- The **domain** of R is the set of all first entries that actually appear: dom(R) = {a ∈ A : (a, b) ∈ R for some b}.
- The **co-domain** is the whole set B. It is declared in advance, not discovered from the relation.
- The **range** is the set of second entries that actually appear: range(R) = {b ∈ B : (a, b) ∈ R for some a}.

> Let A = {1, 2, 3, 4} and B = {1, 4, 9, 16, 25} with R = {(a, b) : b = a²}. Then the domain is {1, 2, 3, 4}, the co-domain is {1, 4, 9, 16, 25}, and the range is {1, 4, 9, 16}. The range is a subset of the co-domain, and here it is a proper subset because 25 is never reached.

>> **The range never exceeds the co-domain.** If your answer for a range contains an element that is not in the stated co-domain, either the co-domain is wrong or you have made an arithmetic error. Use this as a check.

## Domain is not always the first set

The relation is a subset of A × B, but the domain need not be all of A. In R = {(1, 2), (3, 6)} from A = {1, 2, 3} to B, the element 2 of A is related to nothing, so it is not in the domain. Similarly the range need not be all of B.

An element of A with no arrow leaving it is simply not in the domain. An element of B with no arrow arriving is simply not in the range. Neither is an error.

## Inverse relation

If R ⊆ A × B, the **inverse relation** R⁻¹ ⊆ B × A is obtained by reversing every pair:

= R⁻¹ = {(b, a) : (a, b) ∈ R}

The domain of R⁻¹ is the range of R, and the range of R⁻¹ is the domain of R. In the graph, R⁻¹ is R reflected in the line y = x. This operation becomes genuinely important when we reach inverse functions, where R⁻¹ turns out to be a function only if R was one-one.

## Relations on a single set

When A = B, a relation is a subset of A × A and is called a **relation on A**, or a binary relation. "Is less than" and "is equal to" on R, "divides" on N and "is parallel to" on lines are all of this kind. The properties reflexive, symmetric and transitive are defined only for relations on a single set, because they compare an element with another element of the same set.

{{deriv:equiv-classes-partition}}
## A relation that is not a function
## A relation that is not a function

Take A = {1, 2, 3} and B = {4, 5} with R = {(1, 4), (1, 5), (2, 4)}. This is a perfectly good relation: it is a subset of A × B. But the input 1 is sent to two different outputs, so it is not a function. The next section makes that distinction precise.
`
    },
    {
      id: "functions",
      topic: "Functions as a special type of relation",
      title: "Functions: relations with no ambiguity",
      body: `
{{figure:function-test}}
A **function** from A to B is a relation in which every element of A appears exactly once as a first entry. In the language of arrows: every element of the domain set has one and only one arrow leaving it.

= f : A → B is a function if every a ∈ A has exactly one image f(a) ∈ B

Note what the definition does **not** say. It does not forbid two inputs sharing an output — that is allowed and common, as in f(x) = x². It does not require every element of B to be used. It only forbids one input from having two outputs.

## The three ways a relation fails to be a function

1. **An element of A has two images**: {(1, 4), (1, 5)} fails.
2. **An element of A has no image**: with A = {1, 2, 3}, the relation {(1, 4), (2, 4)} fails because 3 has no arrow. A function from A must be defined on all of A.
3. **The vertical-line test on the graph**: a curve in the plane is the graph of a function of x exactly when no vertical line meets it twice.

>> **A circle fails the vertical-line test.** The circle x² + y² = 25 is a relation, not a function of x, because x = 3 meets it at y = 4 and y = −4. The upper semicircle alone is a function: f(x) = √(25 − x²).

## Domain, co-domain and range of a function

These carry over from relations unchanged, with one addition: for a function f : A → B the domain is **always all of A**, by definition. What can still vary is the range.

- **Domain**: the set of permitted inputs.
- **Co-domain**: the set the outputs are declared to live in.
- **Range**: the set of outputs actually produced, so range ⊆ co-domain.

The co-domain is part of the definition, not a consequence of the rule. The functions f : R → R, f(x) = x² and g : R → [0, ∞), g(x) = x² have the same rule and the same range, but only g is onto. That difference is what "onto" will mean in the next section.

## Finding the domain of a real function

For real-valued functions the domain is usually R minus the inputs that break the rule. There are exactly three things to look for.

1. **A denominator**: exclude every x that makes it zero. For f(x) = 1/(x − 3), the domain is R − {3}.
2. **A square root (or any even root)**: require the quantity inside to be non-negative. For f(x) = √(x − 2), the domain is [2, ∞).
3. **A logarithm**: require the argument to be positive, strictly. For f(x) = log(x + 1), the domain is (−1, ∞).

More complicated functions combine these, and then the domain is the intersection of the separate conditions.

> Find the domain of f(x) = √(x − 1)/(x − 4).
>
> The root needs x − 1 ≥ 0, so x ≥ 1. The denominator needs x ≠ 4. Both must hold, so the domain is [1, 4) ∪ (4, ∞).

## Finding the range

There is no mechanical procedure, but three reliable strategies cover the syllabus.

- **From the graph**: read off the lowest and highest y-values the curve reaches.
- **From completing the square**: for a quadratic, write it as a(x − h)² + k; the range is then [k, ∞) or (−∞, k] depending on the sign of a.
- **From solving for x**: set y = f(x), solve for x in terms of y, and ask which y-values allow a real solution. This is the most rigorous method and the one to use when the question says "find the range" without a graph.

> Find the range of f(x) = (x + 2)/(x − 3).
>
> Let y = (x + 2)/(x − 3). Then y(x − 3) = x + 2, so x(y − 1) = 3y + 2 and x = (3y + 2)/(y − 1). A real x exists for every y except y = 1. So the range is R − {1}.

The excluded value is always the value the function approaches but never reaches; here, as x grows, (x + 2)/(x − 3) approaches 1.

## Equality of functions

Two functions f and g are equal when they have the same domain, the same co-domain, and f(x) = g(x) for every x in that domain. The rule alone is not enough.

>> **f(x) = x and g(x) = x²/x are not equal.** The rule of g is undefined at x = 0, so dom(g) = R − {0} while dom(f) = R. Cancelling the x changes the function, and this is exactly the kind of cancellation that loses marks in calculus later.
`
    },
    {
      id: "standard",
      topic: "Standard real functions and their graphs",
      title: "The standard functions and their graphs",
      body: `
{{figure:special-graphs}}
Every function in this section must be known in three forms: the rule, the graph, and the domain-range pair. Sketching is examinable, so practise drawing them by hand until they take ten seconds each.

## Constant function

f(x) = k for a fixed real k. The graph is a horizontal line at height k. Domain R, range {k}. If k = 0 it is the x-axis itself.

## Identity function

f(x) = x. The graph is the line y = x through the origin at 45°. Domain R, range R. It is the function that changes nothing, and it is the identity element for composition: f ∘ I = I ∘ f = f.

## Polynomial functions

f(x) = a₀ + a₁x + a₂x² + … + aₙxⁿ with aₙ ≠ 0. Domain R always. The range depends on the degree and the leading coefficient; for even degree the graph has a turning point that fixes a minimum or maximum, and for odd degree the range is R.

The quadratic case is the one to know cold. f(x) = ax² + bx + c has range [k, ∞) when a > 0 and (−∞, k] when a < 0, where k is the value at the vertex x = −b/2a.

## Rational functions

f(x) = p(x)/q(x) with p and q polynomials. The domain is R minus the roots of q. Near a root of q the graph typically has a vertical asymptote, and at large |x| it approaches a horizontal asymptote determined by the degrees of p and q.

For f(x) = 1/x: domain R − {0}, range R − {0}. The graph is a rectangular hyperbola in the first and third quadrants.

## Modulus function

f(x) = |x|, defined by |x| = x when x ≥ 0 and |x| = −x when x < 0. The graph is V-shaped with its vertex at the origin. Domain R, range [0, ∞). It measures distance from the origin, so |x − a| is the distance from x to a — the fact behind every "solve |x − 2| < 3" question.

## Signum function

f(x) = 1 for x > 0, f(x) = 0 for x = 0, and f(x) = −1 for x < 0. The graph is two horizontal rays with an isolated point at the origin. Domain R, range {−1, 0, 1}. It records the sign of x and discards the size.

## Exponential function

f(x) = aˣ with a > 0, a ≠ 1. Domain R, range (0, ∞). If a > 1 the graph rises and approaches the x-axis as x → −∞; if 0 < a < 1 it falls. The graph always passes through (0, 1) and never touches the x-axis, so the range excludes 0.

## Logarithmic function

f(x) = log_a x with a > 0, a ≠ 1. Domain (0, ∞), range R. It is the inverse of the exponential with the same base, so its graph is the exponential reflected in y = x. It passes through (1, 0) and has a vertical asymptote at x = 0.

## Greatest integer function

f(x) = [x], also written ⌊x⌋, is the greatest integer less than or equal to x. So [2.7] = 2, [3] = 3, and [−1.2] = −2. Note the last one: the greatest integer ≤ −1.2 is −2, not −1, and that is the single most common error with this function.

Domain R, range Z. The graph is a staircase: constant on each interval [n, n + 1) and jumping at every integer. Because of the jump, [x] is the standard example of a function that is defined everywhere but not continuous anywhere it jumps.

## A table worth memorising

| Function | Domain | Range |
| Constant f(x) = k | R | {k} |
| Identity f(x) = x | R | R |
| Modulus f(x) = \\|x\\| | R | [0, ∞) |
| Signum f(x) = sgn x | R | {−1, 0, 1} |
| Exponential aˣ, a > 1 | R | (0, ∞) |
| Logarithm log_a x | (0, ∞) | R |
| Greatest integer [x] | R | Z |
| Reciprocal 1/x | R − {0} | R − {0} |
| Square root √x | [0, ∞) | [0, ∞) |

>> **Ranges are answers, not guesses.** If you are unsure, sketch the graph and look at the vertical extent. The sketch is usually faster and always more reliable than trying to remember the table under exam pressure.
`
    },
    {
      id: "types",
      topic: "One-one, onto and bijective functions",
      title: "One-one, onto and bijective functions",
      body: `
Three adjectives classify how a function connects its domain to its co-domain. They describe the arrows, not the formula, so the same rule can be one-one with one choice of domain and not with another.

## One-one (injective)

A function f : A → B is **one-one** if different inputs always give different outputs.

= f(a₁) = f(a₂) ⟹ a₁ = a₂

Equivalently, no element of B is the image of two different elements of A. The graph test: **a horizontal line meets the graph at most once.**

- f(x) = 2x + 1 on R is one-one.
- f(x) = x² on R is **not** one-one, since f(2) = f(−2) = 4.
- f(x) = x² on [0, ∞) **is** one-one. Restricting the domain repaired it, and this restriction is exactly how the square root is defined.

To prove one-one, assume f(a₁) = f(a₂) and deduce a₁ = a₂ by algebra. To disprove it, exhibit two distinct inputs with the same output — one counterexample is a complete disproof.

> Show f(x) = (2x + 3)/5 is one-one.
>
> Suppose f(a₁) = f(a₂). Then (2a₁ + 3)/5 = (2a₂ + 3)/5, so 2a₁ + 3 = 2a₂ + 3, so a₁ = a₂. Hence f is one-one.

## Onto (surjective)

f : A → B is **onto** if every element of B is the image of something in A, that is, range = co-domain.

= for every b ∈ B there exists a ∈ A with f(a) = b

This is where the co-domain matters. f : R → R, f(x) = x² is not onto, because −1 has no pre-image. But f : R → [0, ∞) with the same rule is onto, because every non-negative number is a square. Nothing about the formula changed; only the declared co-domain did.

To prove onto, take an arbitrary b in the co-domain and produce a formula for a pre-image, then check it lies in the domain.

> Show f : R → R, f(x) = 3x − 4 is onto.
>
> Let b ∈ R. Set a = (b + 4)/3, which is a real number. Then f(a) = 3(b + 4)/3 − 4 = b. So every b has a pre-image and f is onto.

## Bijective

A function that is both one-one and onto is **bijective**, or a one-one correspondence. Bijections are the functions that have inverses: each output comes from exactly one input, which is precisely what is needed to reverse the arrows.

A bijection between finite sets forces equal sizes: if A has m elements and B has n, one-one requires n ≥ m and onto requires m ≥ n, so m = n.

## Counting functions between finite sets

If n(A) = m and n(B) = n, the number of functions from A to B is nᵐ: each of the m inputs independently chooses one of n outputs. In particular the number of functions from a 3-element set to a 2-element set is 2³ = 8.

The counting of one-one functions is different: the first input has n choices, the second n − 1, and so on, giving n(n − 1)…(n − m + 1). This is why a one-one function from a larger set into a smaller one is impossible.

## A worked classification

> Classify f : R → R, f(x) = x³.
>
> One-one: if a³ = b³ then a³ − b³ = 0, so (a − b)(a² + ab + b²) = 0. The second factor is positive unless a = b = 0, so a = b. Onto: for any real b the real cube root b^(1/3) exists and cubes back to b. Hence f is bijective.

>> **Do not assume every cubic is bijective on R.** f(x) = x³ − 3x is not one-one: f(0) = 0 = f(√3) is false, but f(−1) = 2 = f(2), so two inputs share an output. Always verify rather than judging by the degree.
`
    },
    {
      id: "operations",
      topic: "Sum, difference, product, quotient and composition",
      title: "Combining functions",
      body: `
New functions are built from old ones by arithmetic. In every case the domain is the intersection of the domains of the parts — except for the quotient, where you must also remove the zeros of the denominator.

## The four arithmetic combinations

Given f and g with domains D₁ and D₂, define on D₁ ∩ D₂:

= (f + g)(x) = f(x) + g(x)
= (f − g)(x) = f(x) − g(x)
= (fg)(x) = f(x) g(x)
= (f/g)(x) = f(x)/g(x), with g(x) ≠ 0

> Let f(x) = √x and g(x) = √(4 − x). Then D₁ = [0, ∞) and D₂ = (−∞, 4], so both f + g and fg have domain [0, 4]. For f/g the domain is [0, 4) — the endpoint 4 is removed because g(4) = 0.

Note how easy it is to lose an endpoint here. The domain of the quotient is not the intersection written down first; the extra condition g(x) ≠ 0 has to be applied afterwards.

## Composition

The **composite** of f after g is

= (f ∘ g)(x) = f(g(x))

meaning g acts first and f acts on the result. The order matters and cannot be swapped in general: if f(x) = x² and g(x) = x + 1, then (f ∘ g)(x) = (x + 1)² while (g ∘ f)(x) = x² + 1, and these are different functions.

## The domain of a composite

This is the part that examiners test, because it is where students lose the most marks. Two conditions must hold:

1. x must be in the domain of g, since g acts first.
2. g(x) must be in the domain of f, since its output becomes f's input.

The domain of f ∘ g is the set of x satisfying both.

> Let f(x) = √x and g(x) = x − 3. Find the domain of f ∘ g.
>
> The rule is (f ∘ g)(x) = √(x − 3). For the outer root we need x − 3 ≥ 0, that is x ≥ 3, and g itself accepts every real x. So the domain is [3, ∞).

>> **Never simplify before imposing the conditions.** If g(x) = x and f(x) = 1/x, then (f ∘ g)(x) = 1/x has domain R − {0}. But if you were to simplify a composite such as ((x² − 1)/(x − 1)) you might cancel to get x + 1 and mistakenly claim x = 1 is allowed. It is not: the composite was never defined there.

{{deriv:domain-of-composite}}
## Composition is associative but not commutative

(f ∘ g) ∘ h = f ∘ (g ∘ h), so bracketing does not matter. Commutativity fails, as the example above shows. And composition has an identity: the identity function I(x) = x satisfies f ∘ I = I ∘ f = f for every f.

{{deriv:inverse-composition}}
## A worked composite

> Let f(x) = 2x + 1 and g(x) = x². Find f ∘ g, g ∘ f, and f ∘ f.
>
> (f ∘ g)(x) = f(x²) = 2x² + 1.
> (g ∘ f)(x) = g(2x + 1) = (2x + 1)² = 4x² + 4x + 1.
> (f ∘ f)(x) = f(2x + 1) = 2(2x + 1) + 1 = 4x + 3.
>
> All three are different, which is enough to show composition does not commute.

## Decomposing a composite

Examiners also ask the reverse: given h(x) = (3x − 5)⁴, write h as f ∘ g. Take the inner function to be the linear part, g(x) = 3x − 5, and the outer to be the power, f(u) = u⁴. Then f(g(x)) = (3x − 5)⁴. This skill is exactly what the chain rule needs later: differentiating a composite requires you to see it as one.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Counting a Cartesian product
Q: If A = {1, 2, 3} and B = {a, b}, list A × B and verify its element count.
S: The first entries run over 1, 2, 3 and for each the second entries run over a, b.
S: A × B = {(1, a), (1, b), (2, a), (2, b), (3, a), (3, b)}.
S: The count is 6, and n(A) n(B) = 3 × 2 = 6, which agrees.
A: Six ordered pairs, as listed.
C: B × A would contain (a, 1), so it is a different set with the same size.
\`\`\`

\`\`\`ex
Example 2 · Domain of a real function
Q: Find the domain of f(x) = √(x² − 9).
S: The square root requires the inside to be non-negative: x² − 9 ≥ 0.
S: Factoring gives (x − 3)(x + 3) ≥ 0, which holds outside the roots.
S: So x ≤ −3 or x ≥ 3.
A: The domain is (−∞, −3] ∪ [3, ∞).
C: Test x = 0: 0 − 9 = −9 is negative, so 0 must indeed be excluded, and it is.
\`\`\`

\`\`\`ex
Example 3 · Range by solving for x
Q: Find the range of f(x) = 1/(x − 2).
S: Put y = 1/(x − 2) and solve for x: x − 2 = 1/y, so x = 2 + 1/y.
S: A real x exists provided y ≠ 0, since 1/y must be defined.
S: For every y ≠ 0 there is such an x, and it is not 2, so the rule is respected.
A: The range is R − {0}.
C: The graph has a horizontal asymptote y = 0, and the function never takes the value 0 — consistent.
\`\`\`

\`\`\`ex
Example 4 · One-one proof
Q: Show that f(x) = (3x + 2)/7, f : R → R, is one-one.
S: Suppose f(a) = f(b).
S: Then (3a + 2)/7 = (3b + 2)/7, so 3a + 2 = 3b + 2.
S: Subtracting 2 and dividing by 3 gives a = b.
A: Equal images force equal inputs, so f is one-one.
C: The function is a straight line of non-zero slope, and every such line passes the horizontal-line test.
\`\`\`

\`\`\`ex
Example 5 · Onto proof
Q: Show that f : R → R, f(x) = 5x − 7 is onto.
S: Take any b ∈ R and look for a with 5a − 7 = b.
S: Solving gives a = (b + 7)/5, which is a real number for every real b.
S: Substituting back: 5((b + 7)/5) − 7 = b + 7 − 7 = b.
A: Every b has a pre-image, so f is onto; with Example 4's method it is also one-one, hence bijective.
C: A linear function with non-zero slope is always a bijection from R to R.
\`\`\`

\`\`\`ex
Example 6 · Domain of a composite
Q: Let f(x) = √(x + 1) and g(x) = 1/(x − 4). Find the domain of f ∘ g.
S: The inner function g needs x ≠ 4, so 4 is excluded immediately.
S: The outer function requires its input to be non-negative: 1/(x − 4) ≥ 0.
S: A reciprocal is non-negative exactly when its denominator is positive, so x − 4 > 0, giving x > 4.
A: The domain is (4, ∞).
C: Check x = 5: g(5) = 1, and f(1) = √2, which is defined. Check x = 3: g(3) = −1, and f(−1) is undefined, confirming the exclusion.
\`\`\`

\`\`\`ex
Example 7 · Greatest integer values
Q: Evaluate [2.9], [−0.4], [5] and [−3].
S: [2.9] is the greatest integer not exceeding 2.9, which is 2.
S: [−0.4] is the greatest integer not exceeding −0.4. The integers below are −1, −2, …, so the greatest is −1.
S: [5] = 5 because 5 is already an integer.
S: [−3] = −3 for the same reason.
A: 2, −1, 5 and −3 respectively.
C: Notice that [−0.4] = −1, not 0. Rounding toward zero is a different operation and gives the wrong answer for negatives.
\`\`\`

\`\`\`ex
Example 8 · Range of a quadratic by completing the square
Q: Find the range of f(x) = x² − 6x + 11.
S: Complete the square: x² − 6x + 11 = (x − 3)² − 9 + 11 = (x − 3)² + 2.
S: Since (x − 3)² ≥ 0 for every real x, the smallest value of f is 2, attained at x = 3.
S: There is no upper bound, because (x − 3)² grows without limit.
A: The range is [2, ∞).
C: The vertex is at (3, 2), so the graph opens upward from that point — consistent with a minimum of 2.
\`\`\`
`
    }
  ],

  formulas: [
    ["A × B = {(a, b) : a ∈ A, b ∈ B}", "Cartesian product: all ordered pairs."],
    ["n(A × B) = n(A) n(B)", "Size of a product of finite sets."],
    ["R ⊆ A × B", "A relation is any subset of the product."],
    ["dom R = {a : (a, b) ∈ R}", "First entries that occur."],
    ["range R = {b : (a, b) ∈ R}", "Second entries that occur."],
    ["R⁻¹ = {(b, a) : (a, b) ∈ R}", "Reverse every pair."],
    ["f(a₁) = f(a₂) ⟹ a₁ = a₂", "Definition of one-one."],
    ["range f = co-domain f", "Condition for onto."],
    ["(f + g)(x) = f(x) + g(x), domain D₁ ∩ D₂", "Sum of functions."],
    ["(f/g)(x) = f(x)/g(x), g(x) ≠ 0", "Quotient: intersection minus zeros of g."],
    ["(f ∘ g)(x) = f(g(x))", "Composition; g acts first."],
    ["|x| = x if x ≥ 0, −x if x < 0", "Modulus, distance from 0."],
    ["sgn x = 1, 0, −1 for x > 0, x = 0, x < 0", "Signum function."],
    ["[x] = greatest integer ≤ x", "Greatest integer; note [−0.4] = −1."],
    ["number of functions A → B = n(B)^n(A)", "Each input chooses an output."],
    ["number of one-one functions A → B = n(n−1)…(n−m+1)", "Distinct outputs, ordered choices."]
  ],

  mistakes: [
    "Writing A × B = B × A. The product is ordered, so the two differ unless A = B.",
    "Treating the co-domain as the range. The range is what is actually produced; the co-domain is what was declared.",
    "Deciding a relation is a function by looking at the range instead of the domain — it is the inputs that must be unique.",
    "Forgetting that a function from A to B must be defined on every element of A.",
    "Evaluating [−0.4] as 0 by rounding toward zero instead of taking the greatest integer ≤ −0.4, which is −1.",
    "Assuming f(x) = x² is one-one on R. It is not; it is one-one only after restricting the domain to [0, ∞) or (−∞, 0].",
    "Cancelling a factor before stating a domain, so that a point where the original function is undefined is wrongly included.",
    "Claiming a composite f ∘ g and g ∘ f are the same function. They are generally different and must be computed separately.",
    "Taking the domain of f/g as the intersection without also removing the zeros of g.",
    "Proving onto with one example. Onto is a statement about every element of the co-domain, so only a general pre-image formula counts."
  ],

  summary: [
    "A × B is the set of ordered pairs (a, b) with a ∈ A and b ∈ B; it has n(A)n(B) elements and is not commutative.",
    "R × R is the plane, and every relation on R can be drawn as a subset of it.",
    "A relation from A to B is any subset of A × B; a function is a relation in which every element of A has exactly one image.",
    "Domain is the inputs actually used, co-domain is the declared target set, and range is the outputs actually produced with range ⊆ co-domain.",
    "Three things restrict a real domain: a zero denominator, a negative under an even root, and a non-positive logarithm argument.",
    "The standard functions — constant, identity, polynomial, rational, modulus, signum, exponential, logarithmic, greatest integer — must be known with their graphs and their domain-range pairs.",
    "f is one-one when equal outputs force equal inputs, onto when the range fills the co-domain, and bijective when both hold.",
    "f/g requires g(x) ≠ 0 in addition to the shared domain.",
    "(f ∘ g)(x) = f(g(x)), and its domain needs x ∈ dom g together with g(x) ∈ dom f.",
    "Composition is associative but not commutative, and the identity function is its identity element."
  ],

  quiz: [
    {
      q: "If n(A) = 3 and n(B) = 5, how many elements does A × B have?",
      options: ["8", "15", "243", "125"],
      correct: 1,
      why: "n(A × B) = n(A) × n(B) = 3 × 5 = 15. Adding gives 8, which would be the size of a union, not a product."
    },
    {
      q: "Which relation on A = {1, 2, 3} is a function from A to A?",
      options: ["{(1, 2), (2, 3)}", "{(1, 1), (2, 2), (3, 3)}", "{(1, 2), (1, 3), (2, 3)}", "{(1, 1), (2, 2), (3, 3), (1, 2)}"],
      correct: 1,
      why: "Every element of A must appear exactly once as a first entry. The first option omits 3, the third sends 1 to two values, and the fourth repeats the input 1. Only the identity qualifies."
    },
    {
      q: "The domain of f(x) = √(x − 3)/(x − 5) is",
      options: ["[3, ∞)", "[3, 5) ∪ (5, ∞)", "(3, 5) ∪ (5, ∞)", "R − {5}"],
      correct: 1,
      why: "The root needs x − 3 ≥ 0, so x ≥ 3, and the denominator needs x ≠ 5. Both conditions give [3, 5) ∪ (5, ∞). Option 3 wrongly excludes 3, where the function is defined and equals 0."
    },
    {
      q: "The value of [−1.7] + [1.7] is",
      options: ["0", "−1", "1", "2"],
      correct: 1,
      why: "[−1.7] = −2 because −2 is the greatest integer not exceeding −1.7, and [1.7] = 1. Their sum is −1. The tempting answer 0 comes from rounding magnitudes, which is wrong for negatives."
    },
    {
      q: "If f(x) = x² and g(x) = x + 1, then (g ∘ f)(2) equals",
      options: ["5", "9", "6", "3"],
      correct: 0,
      why: "(g ∘ f)(x) = g(f(x)), so f acts first: f(2) = 4, then g(4) = 5. The answer 9 comes from computing (f ∘ g)(2) = f(3) = 9, which is the opposite order."
    }
  ]
};
