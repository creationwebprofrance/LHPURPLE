import { Suite } from "../../Parcours";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../legal.module.css";

export const metadata: Metadata = { title: "Confidentialité et cookies" };

export default function Confidentialite() {
  return (
    <>
      <div className="wrap px">
        <article className={styles.page}>
          <h1>Confidentialité <em>et cookies</em></h1>
          <p>Responsable du traitement des données pour LH-PURPLE [à compléter]</p>
          <h2>Navigation</h2>
          <p>Pour afficher et sécuriser le site, l’hébergeur Vercel Inc. peut traiter des données techniques, comme votre adresse IP, la page demandée et la date de connexion. Durée de conservation des journaux [à compléter].</p>
          <h2>Panier et stockage local</h2>
          <p>La boutique enregistre dans votre navigateur les références des produits choisis, leurs quantités et le mode de retrait ou de livraison. Vous retrouvez ainsi votre panier à votre prochaine visite sur le même appareil.</p>
          <p>Ces informations restent dans le navigateur jusqu’à la suppression des données du site. Vous pouvez retirer chaque article depuis le panier. Si vous bloquez le stockage local, vos choix peuvent être perdus au rechargement.</p>
          <p>Le site ne dépose pas de cookies publicitaires. Les services externes, dont Instagram et Google Maps, appliquent leurs propres règles de confidentialité lorsque vous suivez leurs liens.</p>
          <h2>Demandes de contact</h2>
          <p>Lorsque vous contactez le studio, vos coordonnées et le contenu de votre message servent à répondre à votre demande. Destinataires des messages [à compléter]. Durée de conservation des échanges [à compléter].</p>
          <p>Le questionnaire d’entrée et l’inscription aux actualités sont désactivés. Le site ne recueille aucune donnée de paiement.</p>
          <h2>Traitement des données</h2>
          <p>Bases légales par finalité [à compléter]. Transferts éventuels hors de l’Union européenne et garanties applicables [à compléter].</p>
          <h2>Vos droits</h2>
          <p>Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement. Selon le traitement, vous pouvez également demander sa limitation, vous y opposer, exercer votre droit à la portabilité ou retirer votre consentement.</p>
          <p>Pour exercer vos droits, écrivez à [à compléter]. Vous pouvez aussi adresser une réclamation à la CNIL.</p>
          <p><Link href="/mentions-legales">Coordonnées du studio</Link></p>
        </article>
      </div>
      <Suite titre="Une question ?" href="/contact" label="Contacter le studio" />
    </>
  );
}
