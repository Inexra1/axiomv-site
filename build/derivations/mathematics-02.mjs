/* Original derivations for Mathematics 2 — Relations and Functions. */
export const derivations = {
  "equiv-classes-partition": {
    title: "Equivalence classes partition the set, and every partition comes from a relation",
    steps: [
      "Let R be an equivalence relation on a non-empty set A. For a ∈ A define the equivalence class [a] = {x ∈ A : x R a} — everything related to a.",
      "No class is empty, because reflexivity gives a ∈ [a].",
      "Two classes are either disjoint or identical. Suppose c ∈ [a] ∩ [b]. Then c R a and c R b. Symmetry turns c R a into a R c, and transitivity with c R b gives a R b.",
      "Now take any x ∈ [a], so x R a. With a R b, transitivity gives x R b, hence x ∈ [b], so [a] ⊆ [b]. The same argument with a and b exchanged gives [b] ⊆ [a], so [a] = [b].",
      "Every element lies in at least one class and none lies in two distinct classes, so the classes are non-empty, pairwise disjoint, and fill A — that is, they partition A.",
      "Conversely, begin with a partition of A and define a R b exactly when a and b lie in the same block. A block contains its own members, so R is reflexive; 'the same block' is a symmetric condition, so R is symmetric; and if a, b are in one block and b, c in one block, the blocks coincide because they share b, so a and c are in the same block and R is transitive.",
      "Each direction produces the other, so equivalence relations and partitions of a set are two descriptions of the same structure."
    ],
    after: "This is why arithmetic modulo n works. The classes of the relation 'a − b is divisible by n' are the n remainder sets, and they tile the integers with no gap and no overlap. It is also why 'is similar to' on triangles behaves like equality: it partitions all triangles into shape families."
  },

  "inverse-composition": {
    title: "If f and g are invertible then (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹",
    steps: [
      "Let f : A → B and g : B → C be bijections. Then f⁻¹ : B → A and g⁻¹ : C → B exist.",
      "A composition of bijections is a bijection, so g ∘ f : A → C is invertible and (g ∘ f)⁻¹ : C → A. Both sides of the identity are therefore functions from C to A, and it is enough to show they agree at every point of C.",
      "Take c ∈ C and set b = g⁻¹(c), a = f⁻¹(b). Then f(a) = b and g(b) = c, so (g ∘ f)(a) = g(f(a)) = c.",
      "Applying the inverse of g ∘ f to c therefore returns a.",
      "On the other side, (f⁻¹ ∘ g⁻¹)(c) = f⁻¹(g⁻¹(c)) = f⁻¹(b) = a.",
      "The two functions agree at every c ∈ C, so (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹."
    ],
    after: "The order reverses because the last operation must be undone first: to reverse 'socks then shoes' you remove the shoes first. The matrix version is (AB)⁻¹ = B⁻¹A⁻¹, and the same reasoning applies."
  },

  "domain-of-composite": {
    title: "Finding the domain of a composite function",
    steps: [
      "Write the rule of the composite first: (f ∘ g)(x) = f(g(x)). The inner function g acts first, so x must be in the domain of g before anything else happens.",
      "Require x ∈ dom(g). This eliminates values that make an inner denominator zero or an inner root negative.",
      "Require g(x) ∈ dom(f). The output of g becomes the input of f, so it must satisfy f's own restrictions — for example f(x) = √x needs g(x) ≥ 0, which can exclude perfectly legal inputs of g.",
      "Solve the two conditions together and intersect the solution sets. The domain of f ∘ g is that intersection, not the domain of g alone.",
      "Do not simplify the composite algebraically before imposing the conditions. Cancelling a factor in (f ∘ g)(x) can produce a formula defined at a point that the composite itself never reaches.",
      "The range is then found by applying f to the set of values g actually takes on that restricted domain, not to all of dom(f)."
    ],
    after: "The commonest error is to forget the second condition: f(x) = √x and g(x) = x − 3 give (f ∘ g)(x) = √(x − 3), whose domain is [3, ∞), while dom(g) is all of R. The extra restriction comes entirely from f."
  }
};
