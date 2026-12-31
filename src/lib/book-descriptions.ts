import type { Book } from "./books";

// Keep search copy separate from chapter titles, which follow the manuscripts.
const topics: Record<string, string> = {
  "linear-algebra-i/vector-spaces-and-bases": "How do you tell whether a set of vectors is a basis? Work through span, linear independence and dimension with examples and exercises.",
  "linear-algebra-i/matrices-and-vector-coordinates": "Use matrix multiplication to change the coordinates of a vector from one ordered basis to another.",
  "linear-algebra-i/linear-equations-and-maps": "Write a system of linear equations as a linear map and see how changing the bases of the domain and range changes its matrix.",
  "linear-algebra-i/kernel-image-and-rank": "Find the kernel and image of a linear map, prove the rank–nullity theorem with an adapted basis and apply it to polynomial differentiation.",
  "linear-algebra-i/determinants": "Derive the determinant from oriented area and volume. See how permutations determine the signs in the formula and practise computing determinants.",
  "linear-algebra-i/determinants-of-linear-maps": "Define the determinant of an endomorphism using volume functions and prove the product rule and the criterion for invertibility.",
  "linear-algebra-i/eigenvalues-and-diagonalization": "Use the characteristic polynomial to find eigenvalues, compute eigenspaces and decide whether a matrix has a basis of eigenvectors.",
  "linear-algebra-i/inner-products-and-norms": "Test real and Hermitian inner products on polynomials, matrices and functions. Use the induced norm to measure angles and test orthogonality.",
  "linear-algebra-i/orthogonal-projections-adjoints-and-isometries": "Find the closest vector in a subspace by orthogonal projection. Work through Gram–Schmidt orthogonalisation and finite Fourier sums.",
  "linear-algebra-i/adjoints-and-isometries": "Find the matrix of an adjoint in orthonormal bases, relate its kernel to the image of the original map and characterise linear isometries.",
  "linear-algebra-i/real-spectral-theorem": "Prove the real spectral theorem using the Rayleigh quotient and see why a self-adjoint map has an orthonormal basis of eigenvectors.",
  "linear-algebra-i/singular-value-decomposition": "Construct the singular value decomposition (SVD) from the spectral theorem and use the pseudoinverse to find the shortest least-squares solution.",
  "analysis-i/sets-and-foundations": "Why do the rational numbers have gaps? Study countability, the least upper bound property and the equivalent forms of completeness of the real numbers.",
  "analysis-i/metric-spaces-and-topology": "Use open balls to describe convergence, open and closed sets and limit points in metric spaces. Study compactness and the Heine–Borel theorem.",
  "analysis-i/sequences-of-real-numbers": "Prove the monotone convergence and Bolzano–Weierstrass theorems for real sequences. Compare lim sup and lim inf and apply the Cauchy criterion.",
  "analysis-i/infinite-series-of-numbers": "Choose a convergence test for an infinite series. Work through comparison, ratio, root and Dirichlet tests and examples of conditional convergence.",
  "analysis-i/continuity": "Compare continuity and uniform continuity. Follow proofs of the extreme and intermediate value theorems and study the exponential and logarithm.",
  "analysis-i/differentiation-and-applications": "Apply the mean value theorem and Taylor’s theorem to real functions. Study inverse functions, convexity and L’Hôpital’s rules for limits.",
  "analysis-i/riemann-integration": "Use upper and lower sums to test Riemann integrability. Follow the proof of the fundamental theorem of calculus and compare improper integrals.",
  "analysis-i/sequences-and-series-of-functions": "Distinguish pointwise and uniform convergence, apply the Weierstrass M-test and learn when a power series can be integrated or differentiated term by term.",
  "analysis-i/fourier-analysis": "Derive Fourier coefficients by orthogonal projection. Compare mean square and pointwise convergence and use Parseval’s identity to find the Basel sum.",
  "front-matter/introduction-to-linear-algebra": "What does a camera projection lose? Examples from geometry and differentiation introduce the ideas behind linear maps and their kernels.",
  "front-matter/introduction-to-analysis": "Why does a proposed value for a limit need a proof? An introduction to convergence, completeness and the role of error bounds in real analysis.",
};

export function bookDescription(book: Book, path: string, title: string) {
  const name = book.title;
  const pages: Record<string, string> = {
    "": book.description,
    "problems": `Practise with ${name} problem sets. Open individual sets, check available solutions or follow each exercise back to its chapter.`,
    "appendices/exercise-solutions": `Look up exercises from ${name} by chapter and exercise number. Each entry includes the question, a link to the original exercise and the solution where available.`,
    "appendices/formula-sheet": book.slug === "linear-algebra"
      ? "A linear algebra formula sheet for changes of basis, rank, determinants, eigenvalues, orthogonal projections and singular value decomposition."
      : "A real analysis formula sheet covering convergence tests, Taylor’s theorem, definite and improper integrals, power series and Fourier series.",
    "appendices/assumed-knowledge": `Review the prerequisites for ${name}, including injective, surjective and bijective maps.`,
    "appendices/notation": `Look up the symbols and notation used in ${name}, grouped by topic in the order they appear in the book.`,
    "back-matter/index": `Find definitions and results in the alphabetical index to ${name} and follow the links to their chapters.`,
    "references": `Find the books, papers and other sources cited in ${book.author}’s ${name}.`,
    "front-matter/copyright": `Copyright, attribution and licence terms for sharing the text and illustrations in ${name} by ${book.author}.`,
    "front-matter/acknowledgements": `Contributors and acknowledgements for ${name} by ${book.author}.`,
    "front-matter/about-this-book": `An overview of the topics in ${name} and a guide to the exercises, solutions and margin notes.`,
    "front-matter/about-these-notes": `How ${name} develops the real numbers from rational approximations and separates the main arguments from the margin notes.`,
  };
  if (path.startsWith("front-matter/list-of-")) {
    return `Browse the ${title.slice("List of ".length)} in ${name} and follow each entry to its place in the book.`;
  }
  return topics[path] ?? pages[path] ?? `${title} in ${book.author}’s ${name}.`;
}
