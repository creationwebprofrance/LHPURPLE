import { Suite } from "../../Parcours";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../legal.module.css";

export const metadata: Metadata = { title: "Conditions générales de vente" };

export default function Cgv() {
  return (
    <>
      <div className="wrap px">
        <article className={styles.page}>
          <h1>Conditions générales <em>de vente</em></h1>
          <p>Ces conditions concernent les prestations du studio LH-PURPLE, les formations de l’académie et les produits de la boutique. Les inscriptions, les commandes et les paiements en ligne ne sont pas encore disponibles.</p>
          <h2>Prix et règlement</h2>
          <p>Les prix sont exprimés en euros, toutes taxes comprises. Le studio précise le prix total, les éventuels frais de livraison et le solde à régler avant tout engagement. Moyens et échéances de règlement [à compléter].</p>
          <h2>Prestations et acompte</h2>
          <p>Un acompte est demandé pour réserver votre créneau. Il est déduit du prix de la prestation. Montant [à compléter]. Délai de versement [à compléter].</p>
          <p>Pour déplacer ou annuler un rendez-vous, contactez le studio. En cas d’annulation ou de modification moins de 24 h avant le rendez-vous, l’acompte n’est pas remboursable. Conditions applicables dans les autres cas [à compléter].</p>
          <h2>Formations</h2>
          <p>Avant l’inscription, vérifiez avec l’académie le programme, le niveau requis, les dates, le lieu et le coût du kit éventuel. Modalités de confirmation, montant et délai de versement de l’acompte [à compléter]. Conditions de report, d’annulation et de remboursement [à compléter].</p>
          <h2>Boutique et livraison</h2>
          <p>Les produits sont proposés sous réserve de disponibilité. Le retrait à Jarry est gratuit. Zones de livraison, frais et délais [à compléter]. Certains produits peuvent faire l’objet de restrictions de transport selon leur fiche de sécurité.</p>
          <h2>Rétractation, retours et remboursements</h2>
          <p>Pour les ventes à distance, les conditions de rétractation dépendent de la nature de l’achat et du statut de l’acheteur. Délais, exceptions et formulaire de rétractation [à compléter].</p>
          <p>Pour signaler un produit endommagé ou demander un retour, contactez le studio en précisant la référence de votre achat. Adresse de retour, frais, modalités et délais de remboursement [à compléter].</p>
          <h2>Garanties et réclamations</h2>
          <p>Les garanties légales applicables restent acquises. Pour toute réclamation, écrivez à [à compléter]. Coordonnées du médiateur de la consommation [à compléter].</p>
          <p><Link href="/mentions-legales">Identité et coordonnées du vendeur</Link></p>
        </article>
      </div>
      <Suite titre="Une question ?" href="/contact" label="Contacter le studio" />
    </>
  );
}
