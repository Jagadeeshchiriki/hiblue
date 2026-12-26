import "./globals.css";
import "lenis/dist/lenis.css";
import { Josefin_Sans } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll/SmoothScroll";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin-sans", 
});

export const metadata = {
  icons: { icon: "/images/home/layout/hiblue-mark.webp" },
  title: { default: "HI BLUE MODULAR INDUSTRIES LLP", template: "%s | HI BLUE" },
  description:
    "Considered interiors, thoughtful materials and beautifully executed spaces.",
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={josefinSans.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
