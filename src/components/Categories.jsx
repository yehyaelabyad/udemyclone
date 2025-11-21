import "./Categories.css";
import genAI from "../assets/cat-generative-ai.png";
import itImg from "../assets/cat-it.png";
import dataImg from "../assets/cat-data.png";

export default function Categories() {
  return (
    <div className="categories-section">
      <h2 className="categories-title">
        Learn essential career and life skills
      </h2>

      <div className="categories-container">
        <div className="category-card">
          <img src={genAI} className="category-image" />
          <p className="category-title">Generative AI</p>
          <p className="category-students">18.3M students</p>
        </div>

        <div className="category-card">
          <img src={itImg} className="category-image" />
          <p className="category-title">IT Certifications</p>
          <p className="category-students">14.4M students</p>
        </div>

        <div className="category-card">
          <img src={dataImg} className="category-image" />
          <p className="category-title">Data Science</p>
          <p className="category-students">8.9M students</p>
        </div>
      </div>
    </div>
  );
}
