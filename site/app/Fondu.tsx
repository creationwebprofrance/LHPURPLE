import { ViewTransition } from "react";

/** Fondu entre deux pages : joué à l'arrivée et au départ, jamais pendant l'usage de la page. */
export default function Fondu({ children }: { children: React.ReactNode }) {
  return <ViewTransition default="none" enter="page" exit="page">{children}</ViewTransition>;
}
