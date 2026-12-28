import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flow-root">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
