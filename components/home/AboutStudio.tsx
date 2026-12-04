export function AboutStudio() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="shell">
        <div className="about-copy">
          <h2 id="about-heading">A small studio, close to the people who use it</h2>
          <p>
            YojiLabs is intentionally small. There are no account layers or handoffs. You work
            directly with the founders who design, write, and support your software.
          </p>
        </div>

        {/* photo-slot: dining-room-before-open | 21:9 | sits between the studio copy and the founders line */}
        <div className="founders-quiet">
          <h3>Founders</h3>
          <p>Founder portraits coming soon.</p>
        </div>
      </div>
    </section>
  );
}
