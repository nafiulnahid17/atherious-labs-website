import { services } from "./catalogue";
import { categories } from "./navigation";

export const products = [
  ["lexglobal-bd", "LexGlobal BD", "Legal research and drafting for Bangladesh", "LexGlobal BD helps people, lawyers and students explore legal questions in Bangladesh, prepare first drafts and organize case materials.", "Start with a legal question", "Describe the issue in plain language. Use the response to identify missing details and prepare questions for a qualified lawyer. Check citations against the original law before relying on a draft.", "Ask about LexGlobal BD", "mailto:contact@atheriouslabs.com?subject=LexGlobal%20BD"],
  ["sunshot-ai", "SunShot AI", "One workspace for words, code and images", "SunShot AI brings conversational assistance, coding and creative tools together. Explore how a project can move from a written brief to a visual concept.", "From brief to prototype", "Start with the intended audience and a sample of the output you need. Refine the copy, explore a visual direction or ask for code to test a first idea.", "Visit SunShot AI", "https://sunshot.atheriouslabs.com/"],
  ["cherry", "Cherry", "Everyday actions, in your own voice", "Cherry is a voice assistant in development at Atherious Labs for hands-free tasks such as placing calls, opening apps and controlling music.", "Hey Cherry", "The design starts with a spoken request. Calling a contact or playing a track should take a short instruction, with the device owner in control of permissions.", "Explore the voice experience", "/explore/#cherry"],
  ["lexwork", "LexWork", "What comes next for LexWork", "LexWork is a planned Atherious Labs product. Contact the team for information about its development and future opportunities to collaborate.", "Project updates", "Public features, pricing and a release date have yet to be announced. If you are interested in evaluating LexWork, tell us about your team and the problem you hope to solve.", "Ask about LexWork", "mailto:contact@atheriouslabs.com?subject=LexWork"],
  ["vexora", "Vexora AI", "Automation for Adobe Illustrator", "Vexora AI focuses on Illustrator workflows for design teams working with vector artwork. Explore the product and discuss your production process.", "Design production", "Identify a step your team repeats across files. A sample input, an expected output and the Illustrator version help the team assess where automation fits.", "Visit Vexora AI", "https://vexora.atheriouslabs.com/"],
] as const;

type Entry = {title:string; headline:string; description:string; sections:readonly (readonly [string,string,string?,string?])[]; action:readonly [string,string]};
export const pages: Record<string, Entry> = {
  "research": {title:"Research & Innovation",headline:"Research & Innovation",description:"Explore research questions in legal AI, voice interaction and design automation at Atherious Labs.",sections:[],action:["Contact us","/contact/"]},
  "client-success": {title:"Client Success",headline:"Client Success",description:"Plan a pilot, define success measures and share feedback on a project with Atherious Labs.",sections:[],action:["Contact us","/contact/"]},
  "team": {title:"Our Team",headline:"Our Team",description:"Meet Md.Nahid (The Artist), Somaya Harun, Raihan Naim and Anik Ekhtiar from Atherious Labs and LexGlobal BD.",sections:[],action:["Contact us","/contact/"]},
  "founder": {title:"Founder’s Journey",headline:"Founder’s Journey",description:"From Rajshahi to Atherious Labs, follow Md. Nahid Alom’s path through design, engineering and AI.",sections:[],action:["Contact us","/contact/"]},
  services: {
    title:"AI, Web Development & Creative Services",
    headline:"Have an idea? Let's turn it into reality.",
    description:"Explore website development, mobile apps, custom AI, automation, e-commerce, branding, promotional videos and digital marketing. Share your project with Atherious Labs.",
    sections:services.map(([name,description])=>[name,description] as const),
    action:["Share your idea","/services/#idea"]
  },
  products:{
    title:"AI Products and Platforms",headline:"The products of Atherious Labs",
    description:"Explore LexGlobal BD, SunShot AI, Cherry, LexWork and Vexora AI, from legal research and creative work to voice control and design automation.",
    sections:products.map(([id,name,,summary])=>[name,summary,"Explore "+name,"/products/"+id+"/"]),
    action:["Experience the product showcase","/explore/#sunshot"]
  },
  community:{
    title:"Join Our Community | Employee Registration",headline:"Join the people behind the products",
    description:"Find the right way to join Atherious Labs. Employees can go directly to registration, and prospective contributors can contact the team about opportunities.",
    sections:[
      ["Already part of the team?","Use employee registration to submit your details for review. Follow the instructions on the registration site and keep your sign-in codes private."],
      ["Interested in joining?","Introduce yourself by email with your area of expertise, a portfolio link and one project you would like to work on. Employee registration is for onboarding.","Introduce yourself","mailto:contact@atheriouslabs.com?subject=Joining%20Atherious%20Labs"],
      ["Representing an organization?","If you want to run a pilot or build a product together, use the partnership route.","Become a Partner","/partnership/"]
    ],action:["Register as an employee","https://registration.atheriouslabs.com/employees"]
  },
  partnership:{
    title:"Become a Partner | AI Research and Product Development",headline:"Build the next product together",
    description:"Propose a joint AI research project, product pilot or engineering partnership with Atherious Labs. Learn what to include in your first conversation.",
    sections:[
      ["Start with a measurable problem","Tell us who encounters the problem, what they do today and how you would measure a better outcome. A short example is more useful than a long specification."],
      ["Choose a first milestone","A prototype can test an idea. A pilot can measure it in a real workflow. Include the technical constraints, timeline and people who will evaluate the result."],
      ["Send a nonconfidential brief","Include your organization, your role and the resources each team could contribute. Leave customer records and credentials out of the initial email.","Review our services","/services/"]
    ],action:["Propose a partnership","mailto:contact@atheriouslabs.com?subject=Partnership%20proposal"]
  },
  about:{
    title:"About Atherious Labs | AI Research and Development in Bangladesh",headline:"Founded in Bangladesh. Building intelligent systems.",
    description:"Atherious Labs is an AI technology company in Bangladesh founded by Md. Nahid Alom. Meet the founder and explore the lab’s research, software and products.",
    sections:[
      ["What we develop","Our work spans AI agents, automation and full-stack software. We also develop products for legal research, creative work and voice interaction.","Our Products","/products/"],
      ["Founder and CEO","Md. Nahid Alom, also known as The Artist, founded Atherious Labs and leads the company as CEO.","Meet the founder","https://ceo.artist.atheriouslabs.com/"],
      ["Follow the lab","Find company announcements and product updates on the official Atherious Labs Facebook page.","Atherious Labs on Facebook","https://www.facebook.com/atheriouslabs"]
    ],action:["Explore the lab","/explore/"]
  },
  contact:{
    title:"Contact Atherious Labs | Projects and Inquiries",headline:"What would you like to build?",
    description:"Reach Atherious Labs at contact@atheriouslabs.com for software projects, product questions, AI partnerships and company inquiries.",
    sections:[
      ["Project inquiries","Describe your users, current workflow and intended outcome. Include a target timeline and budget range if known.","Open the project inquiry form","/explore/#contact"],
      ["Product questions","Include the product name, your device and the step where you need help. Keep passwords, client records and personal documents out of your message.","Browse our products","/products/"],
      ["Business collaboration","For research, investment or distribution inquiries, tell us about your organization and the proposed collaboration.","Become a Partner","/partnership/"]
    ],action:["contact@atheriouslabs.com","mailto:contact@atheriouslabs.com"]
  }
};
for (const [id,name,headline,description,section,text,label,url] of products) {
  pages["products/"+id]={title:name+" | "+headline,headline,description,sections:[[section,text],...(id==="lexglobal-bd"?[["Platform access","The official platform is hosted at lexglobalbd.live. If it is unavailable, contact Atherious Labs for an update.","Visit LexGlobal BD","https://lexglobalbd.live/"] as const]:[]),["Atherious Labs products","Discover the rest of our product portfolio and projects in development.","Our Products","/products/"]],action:[label,url]};
}
export function label(path:string){
  return categories.find(([id])=>id===path)?.[1] ?? products.find(([id])=>"products/"+id===path)?.[1] ?? pages[path]?.title ?? "Atherious Labs";
}


