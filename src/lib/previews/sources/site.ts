import { sitePages } from "../../site-pages";
import type { PreviewSource } from "../catalog";
import { textExcerpt } from "../html";

const site: PreviewSource = ({ add }) => {
  for (const [path, { title, description }] of Object.entries(sitePages)) add(path, "", textExcerpt(title, description));
};
export default site;
