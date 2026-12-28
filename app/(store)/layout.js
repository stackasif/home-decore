import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";

export default function StoreLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
