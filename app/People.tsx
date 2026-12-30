import { Users } from "lucide-react";
import "./people.css";

export default function People() {
  return (
    <div className="people">
      <div className="peopleIntro">
        <div className="peopleMark">
          <img src="/home/brand.webp" width="74" height="66" alt="" />
          <span>Atherious Labs</span>
        </div>
        <h1><Users aria-hidden="true" /> Our team</h1>
        <p>Meet our founder and brand ambassador.</p>
      </div>
      <div className="peoplePair">
        <div>
          <img src="/lab/nahid.webp" alt="Md.Nahid (The Artist)" />
          <small>Founder &amp; CEO</small>
          <h2>Md.Nahid (The Artist)</h2>
          <p>Nahid founded Atherious Labs in Bangladesh. He leads product development across the lab, from legal research tools to voice assistants.</p>
          <a href="/founder/">Founder’s journey ↗</a>
        </div>
        <div>
          <img src="/lab/somaya-harun.webp" alt="Somaya Harun" />
          <small>Brand Ambassador</small>
          <h2>Somaya Harun</h2>
          <p>Miss Bangladesh 2023 · Miss Earth BD 2025</p>
          <p>Somaya represents Atherious Labs in films and campaigns that introduce our products to new audiences.</p>
        </div>
      </div>
    </div>
  );
}
