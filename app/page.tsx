import Home from "./Home";
import { categories } from "./navigation";
import { Schema } from "./seo";

export default function Page(){
  return <>
    <Schema path=""/>
    <Home/>
    <footer className="lab-footer">
      <nav aria-label="Explore Atherious Labs">
        {categories.map(([slug,title])=><a key={slug} href={"/"+slug+"/"}>{title}</a>)}
      </nav>
    </footer>
  </>;
}
