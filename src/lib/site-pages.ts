import { books } from "./books";

export const siteName = "XYZ Maths";
export const booksSection = { title: "Books", href: "/books/" };
export const weeklySection = { title: "Problem of the Week", href: "/pow/" };

const subjects = new Intl.ListFormat("en-AU").format(books.map(book => book.subject ?? book.title));
// Keep the homepage title short when the catalogue outgrows a single line.
const listSubjects = subjects.length <= 50;
const subjectPhrase = listSubjects ? ` on ${subjects.toLowerCase()}` : "";
const homeDescription = `Course notes${subjectPhrase} at NYU Courant. Try a problem set, check a worked solution or download ${books.length === 2 ? "either" : "a"} book as a PDF.`;
const bookTitles = new Intl.ListFormat("en-AU").format(books.map(book => book.title));

export const sitePages = {
  "/": {
    title: siteName,
    searchTitle: listSubjects ? subjects : "Course Notes and Problem of the Week",
    description: homeDescription,
  },
  [booksSection.href]: {
    title: "XYZ Books",
    searchTitle: "Maths Books and Course Notes",
    description: `Read the books online or download free PDFs. ${books.length === 2 ? "Both " + bookTitles : "The books"} include problem sets and formula sheets.`,
  },
  [weeklySection.href]: {
    title: "XYZ PoW",
    searchTitle: weeklySection.title,
    description: "Try maths and programming problems from Project Euler and Codeforces. Each problem has a solution and an editorial that explains the method.",
  },
  "/whats-new/": {
    title: "What’s new",
    searchTitle: "Website Updates and Book Releases",
    description: "Website updates and the latest book editions from XYZ Maths.",
  },
};
