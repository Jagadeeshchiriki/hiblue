import ContentPage from "@/app/components/ContentPage/ContentPage";
import ServiceShowcase from "./ServiceShowcase";

export const metadata = {
  title: "Our services",
};

export default function ServicesPage() {
  return (
    <ContentPage
      title={
        <>
          One vision,
          <br />
          thoughtfully delivered.
        </>
      }
      copy="From early space planning to material selection and on-site execution, our service structure is designed to keep every decision connected."
      fullHeightHero
    >
      <ServiceShowcase />
    </ContentPage>
  );
}
