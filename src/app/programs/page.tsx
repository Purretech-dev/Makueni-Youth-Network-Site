const programs = [
  [
    "Advocacy & Civic Engagement",
    "Public participation, governance literacy, accountability forums, and youth representation."
  ],
  [
    "Leadership & Talent Development",
    "Leadership labs, talent platforms, peer networks, and practical opportunities for young people."
  ],
  [
    "Education & Capacity Enhancement",
    "Training sessions, resource sharing, mentorship, and skills development for youth groups."
  ],
  [
    "Mentorship & Support",
    "Guidance from experienced leaders, role models, professionals, and community partners."
  ],
  [
    "Research & Assessments",
    "Youth-centered evidence gathering that helps programs respond to real community needs."
  ],
  [
    "Fundraising & Partnerships",
    "Mobilizing resources, partnerships, and support for youth programs and community activities."
  ]
];

export const metadata = {
  title: "Programs | Makueni Youth Network"
};

export default function ProgramsPage() {
  return (
    <main>
      <section className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">Programs</p>
              <h1>Clear pillars for youth development and community action.</h1>
            </div>
            <p>
              Each program page can later include objectives, beneficiaries, photos, reports, and
              measurable outcomes.
            </p>
          </div>
          <div className="grid three">
            {programs.map(([title, copy]) => (
              <article className="card" key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
