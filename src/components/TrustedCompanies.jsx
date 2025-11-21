import "./Trusted.css";

export default function TrustedCompanies() {
  const logos = [
    "https://cdn.simpleicons.org/cisco",
    "https://cdn.simpleicons.org/ericsson",
    "https://cdn.simpleicons.org/samsung",
  ];

  return (
    <section className="trusted">
      <p>Trusted by over 17,000 companies worldwide</p>

      <div className="trusted-logos">
        {logos.map((logo, i) => (
          <div key={i} className="logo-container">
            <img src={logo} alt="company logo" className="company-logo" />
          </div>
        ))}
      </div>
    </section>
  );
}
