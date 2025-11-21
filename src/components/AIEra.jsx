import "./AIEra.css";
import aiEraImage from "../assets/ai-era.png";

export default function AIEra() {
  return (
    <section className="ai-era">
      <div className="ai-text">
        <h2>Reimagine your career in the AI era</h2>
        <p>Access fresh content from real-world experts.</p>
        <button>Learn more</button>
      </div>

      <img src={aiEraImage} alt="AI Era" className="ai-img" />
    </section>
  );
}
