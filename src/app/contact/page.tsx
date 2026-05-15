import ContactForm from "./contact-form";

export const metadata = {
  title: "Contact | Makueni Youth Network"
};

export default function ContactPage() {
  return (
    <main>
      <section className="section">
        <div className="section-inner split">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Partner, volunteer, support, or ask about our programs.</h1>
            <p>
              Use the form to reach the team. Messages are validated before storage and reviewed
              through the admin dashboard.
            </p>
            <div className="card">
              <h3>Office</h3>
              <p>Wote, Makueni County</p>
              <p>info@makueniyouth.org</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
