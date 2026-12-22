import Header from "./Header";
import Footer from "./Footer";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="interieur" id="top">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
