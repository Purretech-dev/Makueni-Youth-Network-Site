export const metadata = {
  title: "About | Makueni Youth Network"
};

export default function AboutPage() {
  return (
    <main>
      <section className="section">
        <div className="section-inner split">
          <div>
            <p className="eyebrow">About the network</p>
            <h1>Young people organizing for accountable, inclusive communities.</h1>
            <p>
              Makueni Youth Network is a youth-focused organization working to strengthen civic
              participation, leadership, mentorship, and access to opportunity for young people in
              Makueni County.
            </p>
          </div>
          <div className="card">
            <h3>Our focus</h3>
            <p>
              We connect youth voices to public participation spaces, equip emerging leaders, and
              build partnerships that create practical pathways for community transformation.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner grid three">
          <article className="card">
            <h3>Mission</h3>
            <p>
              To empower young people through advocacy, mentorship, education, and leadership
              development.
            </p>
          </article>
          <article className="card">
            <h3>Vision</h3>
            <p>
              A county where youth are informed, included, and equipped to lead positive change.
            </p>
          </article>
          <article className="card">
            <h3>Values</h3>
            <p>Integrity, inclusion, accountability, collaboration, and youth-led action.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
