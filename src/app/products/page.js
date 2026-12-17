import ContentPage from "@/app/components/ContentPage/ContentPage";
import ProductShowcase from "./ProductShowcase";

export const metadata = {
  title: "Our products",
};

export default function ProductsPage() {
  return (
    <ContentPage
      title={
        <>
          Made with purpose,
          <br />
          built for everyday life.
        </>
      }
      copy="From modular kitchens to purpose-built interior fixtures, every HiBlue product is manufactured with precision, functionality, and lasting quality in mind."
      fullHeightHero
    >
      <ProductShowcase />
    </ContentPage>
  );
}
