import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImportanceSection from "./components/ImportanceSection";
import Cards from "./components/Cards";
import DailyCareSection from "./components/DailyCareSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Navbar />
      <main>
        <Hero />
        <ImportanceSection />
        <Cards />
        <DailyCareSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
