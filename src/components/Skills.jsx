import { skillTabs } from "../data/data";
import "./Skills.css";

export default function Skills() {
  const tab = skillTabs[0];

  return (
    <section className="skills">
      <h2>Skills to transform your career</h2>

      <div className="skills-courses">
        {tab.courses.map((c) => (
          <div className="skill-card" key={c.id}>
            <img src={c.image} alt={c.title} />
            <p className="title">{c.title}</p>
            <span className="price">£{c.price}</span>
            <span className="rating">{c.rating} ⭐</span>
          </div>
        ))}
      </div>
    </section>
  );
}
