import Header from "@/app/components/Header/Header";
import Footer from "@/app/components/Footer/Footer";
import ContactExperience from "./ContactExperience";

export const metadata = {
  title: "Contact HI BLUE",
  description:
    "Contact HI BLUE MODULAR INDUSTRIES LLP to discuss modular manufacturing, custom furniture, interior execution, and installation requirements.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactExperience />
      </main>
      <Footer />
    </>
  );
}
