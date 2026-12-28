import Lab from "../Lab";
import Services from "../Services";
import { notFound } from "next/navigation";
import { categories } from "../navigation";
import { label, pages } from "../directory";
import { metadataFor, Schema } from "../seo";
import "./directory.css";

export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(pages).map(key=>({path:key.split("/")}));
type Props={params:Promise<{path:string[]}>};
async function route({params}:Props){
  const key=(await params).path.join("/");
  if(!Object.hasOwn(pages,key)) notFound();
  return key;
}
export async function generateMetadata(props:Props){return metadataFor(await route(props))}
export default async function Directory(props:Props){
  const path=await route(props);
  const {headline,description,sections,action}=pages[path];
  if(path==="services") return <><Schema path="services"/><Services/></>;
  if(["research","client-success","about","team","founder","partnership","contact"].includes(path)) return <><Schema path={path}/><Lab path={path}/></>;
  const links=categories.map(([slug,name])=><a key={slug} href={"/"+slug+"/"} aria-current={slug===path?"page":undefined}>{name}</a>);
  return <div className="lab">
    <Schema path={path}/>
    <header><a href="/" className="lab-brand"><img width="40" height="40" src="/favicon-96.png" alt=""/>Atherious Labs</a><nav aria-label="Primary">{links}</nav></header>
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a>{path.includes("/")&&<><span>/</span><a href="/products/">Our Products</a></>}<span>/</span><span aria-current="page">{label(path)}</span></nav>
      <h1>{headline}</h1><p>{description}</p>
      <a className="lab-action" href={action[1]}>{action[0]} <span aria-hidden="true">↗</span></a>
      {sections.map(([title,body,link,href])=><section key={title}><h2>{title}</h2><div><p>{body}</p>{link&&<a href={href}>{link} <span aria-hidden="true">→</span></a>}</div></section>)}
    </main>
    <footer><a href="/">Atherious Labs</a><nav aria-label="Footer">{links}</nav></footer>
  </div>;
}


