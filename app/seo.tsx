import type { Metadata } from "next";
import { pages, label } from "./directory";

export const origin = "https://atheriouslabs.com";
const brand = "Atherious Labs";
const logo = origin + "/atherious-social-white.jpg";
const email = "contact@atheriouslabs.com";
const org = {"@id":origin+"/#organization"};
const site = {"@id":origin+"/#website"};
export const urlFor = (path:string) => origin + (path ? "/"+path+"/" : "/");
export function metadataFor(path:string):Metadata {
  const url=urlFor(path);
  const title=path==="explore" ? "Product Showcase, Pricing and Leadership | Atherious Labs" :
    path ? pages[path].title + (path==="about"||path==="contact"?"":" | "+brand) : "Atherious Labs — Engineering Intelligent Systems for the Future";
  const description=path==="explore" ? "Experience the Atherious Labs showcase, compare service pricing and send a project inquiry directly to our team." :
    path ? pages[path].description : "Atherious Labs is a Bangladesh-born AI technology company building intelligent products, AI agents, automation solutions, software and next-generation digital platforms.";
  return {title,description,alternates:{canonical:url},
    openGraph:{type:"website",siteName:brand,title,description,url,images:[{url:logo,width:1200,height:1200,type:"image/jpeg",alt:brand+" logo"}]},
    twitter:{card:"summary",title,description,images:[logo]}};
}
export function Schema({path}:{path:string}){
  const url=urlFor(path);
  const meta=metadataFor(path);
  const founder={"@id":origin+"/#founder"};
  const crumbs=[["Home",""],...(path.startsWith("products/")?[["Our Products","products"]]:[]),...(path?[[path==="explore"?"Explore":label(path),path]]:[])];
  const graph:object[]=[
    {...org,"@type":"Organization",name:brand,url:origin+"/",logo,email,founder,sameAs:["https://www.facebook.com/atheriouslabs"],
      contactPoint:{"@type":"ContactPoint",contactType:"General inquiries",email,url:urlFor("contact")}},
    {...founder,"@type":"Person",name:"Md. Nahid Alom",alternateName:"The Artist",jobTitle:"Founder & CEO",url:"https://ceo.artist.atheriouslabs.com/",worksFor:org},
    {...site,"@type":"WebSite",name:brand,url:origin+"/",publisher:org},
    {"@type":"WebPage","@id":url+"#page",url,name:meta.title,description:meta.description,isPartOf:site,about:path.startsWith("products/") && path!=="products/lexwork"?{"@id":url+"#software"}:org,
      ...(path?{breadcrumb:{"@id":url+"#trail"}}:{})}
  ];
  if(path)graph.push({"@type":"BreadcrumbList","@id":url+"#trail",itemListElement:crumbs.map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:urlFor(p)}))});
  if(path==="services") pages.services.sections.forEach(([name,description],i)=>graph.push({"@type":"Service","@id":url+"#service-"+i,name,description,provider:org,url}));
  if(path.startsWith("products/") && path!=="products/lexwork")graph.push({"@type":"SoftwareApplication","@id":url+"#software",name:label(path),description:meta.description,url,creator:org,mainEntityOfPage:{"@id":url+"#page"}});
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
