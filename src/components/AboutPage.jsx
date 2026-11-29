import "./AboutPage.css";

function AboutPage() {
  return (
    <main className="about-section" id="despre">
      <div className="about-header">
        <h2>Despre noi</h2>
        <p>
          Pasiune pentru aluatul dospit lent și ingrediente simple, bine alese
        </p>
      </div>

      <div className="about-story">
        <p>
          La Black and White Pizzeria punem accent pe lucrurile făcute fără
          grabă: aluat frământat cu grijă și lăsat la dospit 48 de ore pentru o
          structură aerată, o crustă rumenită plăcut și un gust curat, ușor de
          digerat.
        </p>
        <p>
          Fie că pregătim pizza clasică, piadina coaptă pe loc sau mini pizza
          pentru porții rapide, păstrăm rețete echilibrate, sosuri aromate și
          ingrediente proaspete pregătite în fiecare zi.
        </p>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <span className="about-card-label">Proces</span>
          <h3 className="about-card-title">Dospire 48 de ore</h3>
          <p className="about-card-text">
            Timpul de fermentație lentă ajută la dezvoltarea aromei naturale a
            aluatului și la obținerea marginilor pufoase și crocante.
          </p>
        </article>

        <article className="about-card">
          <span className="about-card-label">Ingrediente</span>
          <h3 className="about-card-title">Selecție zilnică</h3>
          <p className="about-card-text">
            Folosim mozzarella, mezeluri, legume și condimente atent alese,
            combinate clar astfel încât fiecare ingredient să se simtă.
          </p>
        </article>

        <article className="about-card">
          <span className="about-card-label">Format</span>
          <h3 className="about-card-title">Street & Evenimente</h3>
          <p className="about-card-text">
            Suntem pregătiți atât pentru comenzile de zi cu zi, cât și pentru
            petreceri, întâlniri sau evenimente unde vrei pizza caldă pe loc.
          </p>
        </article>
      </div>
    </main>
  );
}

export default AboutPage;
