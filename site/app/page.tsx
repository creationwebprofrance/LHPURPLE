import Image from "next/image";
import Link from "next/link";
import { aCompleter, description, instagram } from "../lib/contenu";
import { prestations } from "../lib/prestations";
import logo from "../public/logo/LH-PURPLE-logo-clair.png";
import Gallery from "./Gallery";
import styles from "./page.module.css";

const stats = [["10 ans", "d’expertise"], ["5/5", "note clientes"], ["5 pays", "académie 2027"]];
const featured = [
  ["Lashes", prestations.Lashes[2], "gen-volume"],
  ["Brows", prestations.Brows[0], "gen-browlift"],
  ["Semi-permanent", prestations["Semi-permanent"][1], "gen-microshading"],
] as const;
const sessions = [
  ["Extensions de cils", "Guadeloupe", aCompleter.places],
  ["Browlift & teinture", "Martinique", "Liste d’attente"],
  ["Cils & browlift", "Guyane", aCompleter.places],
];
const hours = [["Lundi – vendredi", "9h – 18h"], ["Samedi", "9h – 17h"], ["Dimanche", "Fermé"]];
const reviews = [
  ["Une prestation maîtrisée, des conseils et explications précis pour me guider en tant que cliente.", "Tatiana L.", "19 septembre"],
  ["Très bon accueil, lieu propre. Travail sérieux et résultats magnifiques.", "Valerie H.", "9 septembre"],
];
const directions = "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Z.A Maya Hall, rue Henri Becquerel, Jarry, 97122 Baie-Mahault, Guadeloupe");
const half = "(min-width: 1200px) 538px, (min-width: 700px) 50vw, 100vw";
const third = "(min-width: 1200px) 355px, (min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw";

export default function Home() {
  return (
    <>
      <div className={styles.hero}>
        <Image src="/images/gen-cils-sombre.jpg" alt="Regard avec extensions de cils volume" fill sizes="100vw" preload />
        <div>
          <h1 className="wrap">Votre regard,<br /><i>tout en douceur</i></h1>
        </div>
      </div>
      <div className={`wrap px ${styles.intro}`}>
        <p>{description}</p>
        <div>
          <Link className="button" href="/reserver">Réserver une prestation →</Link>
          <Link className="button ghost" href="/academie">Voir les formations</Link>
        </div>
      </div>
      <div className={`wrap ${styles.home}`}>
        <div className={`card ${styles.stats}`}>
          {stats.map(([value, label]) => (
            <div key={label}><span>{value}</span><small>{label}</small></div>
          ))}
        </div>
        <section className={`px ${styles.featured}`}>
          <div className={styles.row}>
            <h2>Prestations phares</h2>
            <Link href="/prestations">Tarifs →</Link>
          </div>
          <div className={styles.scroll}>
            {featured.map(([category, [name, , price], photo]) => (
              <Link key={name} href="/prestations">
                <span className="photo">
                  <Image src={`/images/${photo}.jpg`} alt={name} fill sizes="(min-width: 1200px) 355px, (min-width: 700px) 33vw, 230px" />
                </span>
                <small>{category}</small>
                <span className={styles.rate}>{name}<span>{price}</span></span>
              </Link>
            ))}
          </div>
        </section>
        <div className={`grid px ${styles.info}`}>
          <section>
            <h2>Prochaines sessions</h2>
            <div>
              {sessions.map(([name, location, status]) => (
                <Link key={name} href="/academie" className={styles.session}>
                  <span>{aCompleter.date}</span>
                  <span>{name}<small>{location}</small></span>
                  <span className={status === "Liste d’attente" ? styles.wait : undefined}>{status}</span>
                </Link>
              ))}
            </div>
          </section>
          <section id="contact">
            <h2>Nous trouver</h2>
            <address>
              <strong>Z.A Maya Hall, rue Henri Becquerel</strong>
              Jarry, 97122 Baie-Mahault
            </address>
            {hours.map(([day, time]) => (
              <div key={day} className={styles.hours}><span>{day}</span><span>{time}</span></div>
            ))}
            <a className="button ghost" href={directions}>Itinéraire</a>
          </section>
        </div>
        <section className={`px ${styles.studio}`}>
          <h2>Le studio</h2>
          <div className={`grid ${styles.photos}`}>
            <div className="photo"><Image src="/images/ig-laurence.jpg" alt="Laurence, fondatrice de LH-PURPLE" fill sizes={half} /></div>
            <div className="photo"><Image src="/images/ig-studio-neon.jpg" alt="Le studio de Jarry et son néon LH Purple" fill sizes={half} /></div>
          </div>
          <p>Laurence, esthéticienne spécialisée dans la beauté du regard, a fondé LH-PURPLE il y a 10 ans. Chadia, formée par elle, applique les mêmes protocoles. Boissons offertes, fauteuil confortable, Z.A Maya Hall à Jarry.</p>
        </section>
        <Gallery />
        <section className="px">
          <div className={styles.row}>
            <h2>Sur Instagram</h2>
            <a href={instagram}>@lhpurple.lashesandbrows ↗</a>
          </div>
          <div className={`grid thirds ${styles.photos}`}>
            <div className="photo"><Image src="/images/ig-formations.jpg" alt="Publication : Formations 2027" fill sizes={third} /></div>
            <div className="photo"><Image src="/images/ig-volume.jpg" alt="Publication : Volume russe, 5 idées reçues" fill sizes={third} /></div>
            <div className={`card ${styles.follow}`}>
              <Image src={logo} alt="Logo LH Purple" width={150} height={110} />
              <strong>8 940 abonnées</strong>
              <span>Avant / après, coulisses et dates de formation.</span>
              <a className="button ghost" href={instagram}>Suivre ↗</a>
            </div>
          </div>
        </section>
        <section className={`px ${styles.reviews}`}>
          <h2>Avis clientes</h2>
          <div className="grid">
            {reviews.map(([quote, name, date]) => (
              <article className="card" key={name}>
                <span role="img" aria-label="5 sur 5">★★★★★</span>
                <p>« {quote} »</p>
                <small>{name} · {date} · avis vérifié</small>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
