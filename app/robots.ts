import { origin } from "./seo";
export default function robots(){
  return {rules:{userAgent:"*",allow:"/",disallow:["/api/","/auth/","/management/","/dashboard/","/admin/","/employees/"]},sitemap:origin+"/sitemap.xml"};
}
