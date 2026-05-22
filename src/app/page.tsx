import Link from "next/link";
import { ArrowRight, BookOpen, HandHeart, Megaphone, UsersRound } from "lucide-react";
import NumberGear from "./components/NumberGear";

const programs = [
  {
    icon: Megaphone,
    title: "Advocacy & Civic Engagement",
    copy: "Youth participation in governance, accountability, and community decision making."
  },
  {
    icon: UsersRound,
    title: "Leadership & Talent Development",
    copy: "Platforms for young people to lead, organize, create, and grow their potential."
  },
  {
    icon: BookOpen,
    title: "Education & Capacity Enhancement",
    copy: "Training, mentorship, and practical learning that prepares youth for opportunity."
  },
  {
    icon: HandHeart,
    title: "Mentorship & Community Support",
    copy: "Guidance, networks, and support systems for resilient youth-led change."
  }
];

const stats = [
  ["5,000+", "Youth reached"],
  ["20+", "Partners and allies"],
  ["4", "Program pillars"],
  ["1", "County focus"]
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Youth-led change in Makueni County</p>
            <h1>Building capable, connected, and civically active young leaders.</h1>
            <p>
              Makueni Youth Network advances advocacy, mentorship, education, and leadership
              development so young people can shape stronger communities.
            </p>
            <div className="actions">
              <Link className="button secondary" href="/programs">
                Explore Programs <ArrowRight size={18} />
              </Link>
              <Link className="button ghost" href="/contact">
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner grid four">
          {stats.map(([value, label]) => (
            <div className="card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <NumberGear />

      <section className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>Programs designed around youth voice and opportunity.</h2>
            </div>
            <p>
              The new site organizes the organization's work into clear pillars, helping visitors,
              partners, and donors understand where their support fits.
            </p>
          </div>
          <div className="grid four">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <article className="card" key={program.title}>
                  <span className="program-icon">
                    <Icon size={23} />
                  </span>
                  <h3>{program.title}</h3>
                  <p>{program.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner split">
          <div>
            <p className="eyebrow">Why it matters</p>
            <h2>From information to measurable community impact.</h2>
            <p>
              The rebuilt platform will make the organization easier to trust and easier to support:
              real stories, event updates, program evidence, and a secure way for people to reach the
              team.
            </p>
            <div className="actions">
              <Link className="button" href="/about">
                Learn About Us
              </Link>
              <Link className="button secondary" href="/news">
                Read Updates
              </Link>
            </div>
          </div>
          <div className="photo-panel" aria-label="Young people gathered in a community meeting" />
        </div>
      </section>
    </main>
  );
}
