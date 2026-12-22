import Fondu from "../Fondu";
import SiteFrame from "../SiteFrame";

// Ce fondu sert entre l'accueil et le reste du site ; entre deux pages, c'est celui de template.tsx.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Fondu><SiteFrame>{children}</SiteFrame></Fondu>;
}
