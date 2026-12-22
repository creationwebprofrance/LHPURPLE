import type { Metadata } from "next";
import Link from "next/link";
import { instagram, reservation } from "../../lib/contenu";
import { conseil } from "../../lib/prestations";
import Accueil from "./Accueil";
import Carte from "./Carte";
import "./refonte.css";

export const metadata: Metadata = {
  title: { absolute: "LH Purple — Cils, sourcils et semi-permanent à Jarry, Guadeloupe" },
  description: "LH Purple, studio et académie du regard à Jarry (Guadeloupe) : extensions de cils, rehaussement, brow lift, microblading et maquillage semi-permanent.",
  icons: { icon: "/media/logo.png" },
};

export const viewport = { themeColor: "#0b0a0c" };

function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => <span className="w" key={i}>{word} </span>);
}

export default function Home() {
  return (
    <Accueil>
      <noscript><style>{".refonte .loader { display: none !important }"}</style></noscript>
      {/* Ouverture : un trait d'eye-liner se tire pendant le chargement, puis l'écran s'ouvre comme une paupière */}
      <div className="loader" id="loader" hidden role="progressbar" aria-label="Chargement">
        <div className="loader__lid loader__lid--top"></div>
        <div className="loader__lid loader__lid--bot"></div>
        <div className="loader__mid">
          <p className="loader__brand" id="loaderBrand">LH Purple</p>
          <i className="loader__line" id="loaderLine"></i>
          <p className="loader__cap" id="loaderCap">Studio &amp; académie du regard</p>
        </div>
      </div>

      <header className="nav" id="nav">
        <a href="#top" className="nav__logo" aria-label="LH Purple, retour en haut"><img className="nav__logo-light" src="/media/logo.png" alt="LH Purple" /><img className="nav__logo-dark" src="/media/logo-dark.png" alt="" /></a>
        <nav className="nav__links" aria-label="Navigation">
          <a href="#carte">La carte</a>
          <a href="#studio">Le studio</a>
          <a href="#academie">L'académie</a>
          <Link href="/boutique">Boutique</Link>
          <a href={reservation} target="_blank" rel="noopener noreferrer" className="nav__cta">Réserver</a>
          <button className="nav__burger" id="burger" aria-controls="menu" type="button" aria-label="Ouvrir le menu" aria-expanded="false"><i></i><i></i></button>
        </nav>
        <i className="nav__thread" id="navThread" aria-hidden="true"></i>
      </header>

      <div className="menu" id="menu" inert data-lenis-prevent="" aria-hidden="true">
        <ol>
          <li><a href="#carte"><span>01</span>La carte</a></li>
          <li><a href="#studio"><span>02</span>Le studio</a></li>
          <li><a href="#academie"><span>03</span>L'académie</a></li>
          <li><a href="#reserver"><span>04</span>Nous trouver</a></li>
          <li><Link href="/boutique"><span>05</span>Boutique</Link></li>
        </ol>
        <p className="menu__foot"><span>Z.A Maya Hall, Jarry</span><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a></p>
      </div>

      <main className="content" id="top">
        {/* HERO : la vidéo plein cadre, la phrase en très grand */}
        <section className="hero" id="hero">
          <div className="hero__media">
            <video id="heroVideo" src="/media/hero.mp4" poster="/media/hero_poster.jpg" muted loop playsInline preload="metadata"></video>
          </div>
          <div className="hero__veil"></div>

          <div className="hero__inner">
            <p className="eyebrow reveal"><span className="dot"></span> Cils · Sourcils · Semi-permanent</p>
            <h1 className="hero__title">
              <span className="line"><span>Votre regard,</span></span>
              <span className="line"><span><em>tout en douceur.</em></span></span>
            </h1>
            <div className="hero__foot">
              <p className="reveal">Studio et académie à Jarry, Guadeloupe.<br />Dix ans d'expertise du regard.</p>
              <a className="btn reveal" href={reservation} target="_blank" rel="noopener noreferrer"><span>Prendre rendez-vous</span><b aria-hidden="true">→</b></a>
            </div>
          </div>
        </section>

        {/* MANIFESTE */}
        <section className="manifesto" id="manifeste">
          <p className="tag reveal">Le regard, rien que le regard</p>
          <p className="manifesto__text" id="manifestoText"><Words text="Un regard se travaille cil à cil, poil à poil, sans jamais forcer le trait. Au studio, on prend le temps d'écouter, de mesurer, puis de poser ce qui vous ressemble : le résultat doit se voir, jamais se remarquer." /></p>
          <div className="stats">
            <div className="stat"><b data-count="10">10</b><span>ans d'expertise du regard</span></div>
            <div className="stat"><b data-count="9000" data-suffix="+">9 000+</b><span>abonnées sur Instagram</span></div>
            <div className="stat"><b data-count="4.9" data-dec="1">4,9</b><span>sur 5, d'après 49 avis</span></div>
          </div>
        </section>

        {/* LE GESTE : séquence pilotée par le défilement */}
        <section className="geste" id="geste">
          <div className="geste__pin">
            <canvas id="gesteCanvas"></canvas>
            <div className="geste__shade"></div>
            <div className="geste__ui">
              <p className="tag">Le geste</p>
              <div className="geste__caps" id="gesteCaps">
                <div className="cap"><span>01</span><h3>Isoler</h3><p>Une première pince écarte un seul cil naturel de ses voisins.</p></div>
                <div className="cap"><span>02</span><h3>Poser</h3><p>L'extension se pose à un millimètre de la paupière, jamais sur la peau.</p></div>
                <div className="cap"><span>03</span><h3>Recommencer</h3><p>Un cil, puis le suivant, jusqu'à ce que le regard soit dessiné.</p></div>
              </div>
              <div className="geste__prog"><i id="gesteProg"></i></div>
            </div>
          </div>
        </section>

        {/* LA CARTE : vrais tarifs */}
        <section className="carte" id="carte">
          <div className="carte__head">
            <p className="tag reveal">La carte</p>
            <h2><span className="line"><span>Trois savoir-faire,</span></span><span className="line"><span><em>un seul regard.</em></span></span></h2>
            <p className="carte__note reveal">Un doute ? {conseil}</p>
          </div>
          <Carte />
          <div className="carte__foot">
            <p>Remplissage : au moins 40 à 50 % des extensions encore en place. Les poses réalisées ailleurs ne sont pas remplies. Venir sans maquillage sur les yeux.</p>
            <Link className="more" href="/prestations">Tous les tarifs et la FAQ</Link>
            <a className="btn btn--ink" href={reservation} target="_blank" rel="noopener noreferrer"><span>Réserver en ligne</span><b aria-hidden="true">→</b></a>
          </div>
        </section>

        {/* LE DÉTAIL : une nature morte des outils, légendée comme une planche */}
        <section className="detail" id="detail">
          <div className="detail__txt">
            <p className="tag reveal">Le matériel</p>
            <h2><span className="line"><span>Au millimètre</span></span><span className="line"><span><em>près.</em></span></span></h2>
            <p className="reveal">Les produits utilisés à l'institut et en formation sont les mêmes que ceux de la boutique : colles, primers, removers, cils et accessoires.</p>
            <Link className="more" href="/boutique">Boutique</Link>
          </div>
          <figure className="still" id="still" aria-label="Pince, plateau de cils et goupillon posés sur un ruban de satin">
            <div className="still__set">
              <img className="still__satin" src="/media/satin.webp" alt="" />
              <img className="still__palette" src="/media/palette.webp" alt="" />
              <img className="still__goupillon" src="/media/goupillon.webp" alt="" />
              <img className="still__pince" src="/media/pince.webp" alt="" />
            </div>
            <figcaption className="note note--pince"><i></i><b><span>01</span>Pince de précision</b></figcaption>
            <figcaption className="note note--palette"><i></i><b><span>02</span>Plateau de cils</b></figcaption>
            <figcaption className="note note--goupillon"><i></i><b><span>03</span>Goupillon</b></figcaption>
          </figure>
        </section>

        {/* LE STUDIO */}
        <section className="studio" id="studio">
          <div className="studio__img"><img src="/media/studio.jpg" alt="Le fauteuil du studio LH Purple, sous la ring light" /></div>
          <div className="studio__txt">
            <p className="tag reveal">Le studio</p>
            <h2><span className="line"><span>Un fauteuil,</span></span><span className="line"><span><em>et tout votre temps.</em></span></span></h2>
            <p className="reveal">Laurence, esthéticienne spécialisée dans la beauté du regard, a fondé LH Purple il y a dix ans. Chadia, formée par elle, applique les mêmes protocoles. Boissons offertes, fauteuil confortable, Z.A Maya Hall à Jarry.</p>
            <div className="studio__sign reveal">
              <img src="/media/laurence.jpg" alt="Laurence au travail" />
              <div><b>Laurence</b><small>Fondatrice &amp; formatrice</small></div>
            </div>
          </div>
        </section>

        {/* TRIPTYQUE : un savoir-faire par image, chaque image s'ouvre comme un regard */}
        <section className="triptych" id="realisations" aria-label="Les trois savoir-faire">
          <figure className="panel">
            <div className="panel__img"><img src="/media/hero_eye.jpg" alt="Gros plan d'un regard en extensions de cils" /></div>
            <figcaption><span>01</span>Les cils</figcaption>
          </figure>
          <figure className="panel">
            <div className="panel__img"><img src="/media/browlift.jpg" alt="Gros plan d'un sourcil restructuré" /></div>
            <figcaption><span>02</span>Les sourcils</figcaption>
          </figure>
          <figure className="panel">
            <div className="panel__img"><img src="/media/microblading.jpg" alt="Microblading en cours, poil à poil" /></div>
            <figcaption><span>03</span>Le semi-permanent</figcaption>
          </figure>
          <a className="triptych__ig" href={instagram} target="_blank" rel="noopener noreferrer">Les réalisations, chaque semaine sur Instagram ↗</a>
        </section>

        {/* ACADÉMIE */}
        <section className="academy" id="academie">
          <div className="academy__head">
            <p className="tag reveal">L'académie</p>
            <h2><span className="line"><span>Apprendre le geste,</span></span><span className="line"><span><em>puis le transmettre.</em></span></span></h2>
            <p className="reveal">Extensions de cils, browlift et teinture, transmis par Laurence. Guadeloupe, Martinique, Guyane, La Réunion, Sénégal.</p>
            <Link className="more" href="/academie">L’académie</Link>
          </div>
          <div className="academy__img"><img src="/media/academie.jpg" alt="Stagiaires s'exerçant à la pose sur tête d'entraînement" /></div>
          <ul className="sessions">
            <li><span className="n">01</span><h3>Extensions de cils</h3><p>Jarry, Guadeloupe</p><em>Débutante</em><b>Date à venir</b></li>
            <li><span className="n">02</span><h3>Browlift &amp; teinture</h3><p>Martinique</p><em>Tous niveaux</em><b className="wait">Liste d'attente</b></li>
            <li><span className="n">03</span><h3>Cils &amp; browlift</h3><p>Guyane</p><em>Débutante</em><b>Date à venir</b></li>
          </ul>
          <a className="btn" href={instagram} target="_blank" rel="noopener noreferrer"><span>Demander le programme</span><b aria-hidden="true">→</b></a>
        </section>

        {/* AVIS */}
        <section className="reviews" aria-label="Avis clientes">
          <p className="tag reveal">Elles en parlent</p>
          <div className="quotes" id="quotes">
            <figure className="quote on">
              <blockquote><Words text="« Une prestation maîtrisée, des conseils et explications précis pour me guider en tant que cliente. »" /></blockquote>
              <figcaption>Tatiana L. <small>19 septembre</small></figcaption>
            </figure>
            <figure className="quote">
              <blockquote><Words text="« Très bon accueil, lieu propre. Travail sérieux et résultats magnifiques. »" /></blockquote>
              <figcaption>Valerie H. <small>9 septembre</small></figcaption>
            </figure>
          </div>
          <div className="quotes__nav" id="quotesNav"><button type="button" className="on" aria-label="Avis 1"></button><button type="button" aria-label="Avis 2"></button></div>
        </section>

        {/* RÉSERVER */}
        <section className="book" id="contact">
          <span id="reserver" aria-hidden="true" />
          <div className="book__head">
            <h2><span className="line"><span>Votre regard,</span></span><span className="line"><span><em>cette semaine ?</em></span></span></h2>
            <p className="reveal">Réservation en ligne. Un acompte est demandé pour bloquer le créneau, déduit du prix de la prestation.</p>
          </div>
          <div className="book__info">
            <div className="info"><span>Adresse</span><p>Z.A Maya Hall, rue Henri Becquerel<br />Jarry, 97122 Baie-Mahault</p></div>
            <div className="info"><span>Horaires</span><p>Lundi – vendredi · 9 h – 18 h<br />Samedi · 9 h – 17 h<br />Dimanche · fermé</p></div>
            <div className="info"><span>Suivre</span><p><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a><br />Avant / après, coulisses et dates de formation.</p></div>
            <a className="submit" href={reservation} target="_blank" rel="noopener noreferrer"><span>Choisir un créneau</span><b aria-hidden="true">→</b></a>
          </div>
        </section>
      </main>

      {/* Pied de page : la ligne du regard se tire de part et d'autre du logo */}
      <footer className="footer" id="footer">
        <div className="footer__mark"><i></i><img src="/media/logo.png" alt="LH Purple" /><i></i></div>
        <div className="footer__cols">
          <div><h4>Le studio</h4><span>Z.A Maya Hall, rue Henri Becquerel</span><span>Jarry, 97122 Baie-Mahault</span></div>
          <div><h4>Horaires</h4><span>Lun – ven · 9 h – 18 h</span><span>Sam · 9 h – 17 h</span></div>
          <div><h4>Suivre</h4><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a></div>
          <div><h4>Réserver</h4><a href={reservation} target="_blank" rel="noopener noreferrer">Choisir un créneau ↗</a></div>
        </div>
        <div className="footer__legal"><span>© 2026 LH Purple · Jarry, Guadeloupe</span><nav aria-label="Informations légales"><Link href="/mentions-legales">Mentions légales</Link> · <Link href="/cgv">CGV</Link> · <Link href="/confidentialite">Confidentialité</Link></nav><a href="#top">Retour en haut ↑</a></div>
      </footer>
    </Accueil>
  );
}
