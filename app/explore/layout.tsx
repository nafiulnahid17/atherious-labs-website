import { metadataFor, Schema } from "../seo";
export const metadata=metadataFor("explore");
export default function Showcase({children}:{children:React.ReactNode}){
  return <><Schema path="explore"/>{children}</>;
}
