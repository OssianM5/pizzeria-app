import "./ContactPage.css";

function ContactPage() {
  return (
    <main className="contact-section" id="contact">
      <div className="contact-header">
        <h2>Contact</h2>
        <p>Ne găsești în Baia Mare — sună pentru comenzi sau scrie-ne</p>
      </div>

      <div className="contact-grid">
        <article className="contact-card">
          <span className="contact-card-label">Telefon</span>
          <a
            href="tel:+40778368807"
            className="contact-card-value contact-card-link"
          >
            +40 778 368 807
          </a>
          <p className="contact-card-sub">
            Apel direct pentru comenzi și detalii
          </p>
        </article>

        <article className="contact-card">
          <span className="contact-card-label">Adresă</span>
          <div className="contact-card-value">
            Bulevardul Independenței 40, 430071 Baia Mare
          </div>
          <p className="contact-card-sub">În parcarea Penny</p>
        </article>

        <article className="contact-card">
          <span className="contact-card-label">Email</span>
          <a
            href="mailto:lupsavioreli@gmail.com"
            className="contact-card-value contact-card-link"
          >
            lupsavioreli@gmail.com
          </a>
          <p className="contact-card-sub">
            Pentru solicitări, colaborări și evenimente
          </p>
        </article>
      </div>

      <div className="contact-map-box">
        <iframe
          title="Locație Bulevardul Independenței 40, Baia Mare"
          className="contact-map-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=Bulevardul%20Independen%C8%9Bei%2040%2C%20430071%20Baia%20Mare&t=&z=16&ie=UTF8&iwloc=&output=embed"
        />
      </div>
    </main>
  );
}

export default ContactPage;
