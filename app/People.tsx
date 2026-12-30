import { Users, UserRound } from "lucide-react";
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
        <p>Meet the people who build our products and share their stories.</p>
      </div>
      <div className="peoplePair">
        <div>
          <img src="/lab/team.webp" alt="Md. Nahid Alom" />
          <small>Founder &amp; CEO</small>
          <h2>Md. Nahid Alom</h2>
          <p>Nahid founded Atherious Labs in Bangladesh. He leads product development across the lab, from legal research tools to voice assistants.</p>
          <a href="/founder/">Founder’s journey ↗</a>
        </div>
        <div>
          <img src="/lab/somaya.webp" alt="Somaya Harun" />
          <small>Brand Ambassador</small>
          <h2>Somaya Harun</h2>
          <p>Somaya is a model and the brand ambassador for Atherious Labs. She introduces the lab’s work to new audiences through films and campaigns.</p>
        </div>
      </div>
      <h2>Core team</h2>
      <ul className="peopleRow" aria-label="Core team">
        {[1, 2, 3, 4].map(slot => (
          <li key={slot}>
            <div><UserRound aria-hidden="true" /></div>
            <h3>Team member {slot}</h3>
            <p>Profile coming soon.</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
