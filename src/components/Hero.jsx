import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Jump into learning — for less</h1>
        <p>Courses start at just £269.99 for new learners!</p>
        <button>Sign up now</button>
      </div>

      <img src="/src/assets/hero.png" alt="hero" className="hero-img" />
    </section>
  );
}
