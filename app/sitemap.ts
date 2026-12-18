import { pages } from "./directory";
import { urlFor } from "./seo";
export default function sitemap(){
  return ["","explore",...Object.keys(pages)].map(path=>({url:urlFor(path)}));
}
