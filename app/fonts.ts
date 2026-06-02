import localFont from "next/font/local";
import { Poppins } from "next/font/google";

export const corpline = localFont({
  src: "./fonts/Corpline DEMO.otf",
  variable: "--font-corpline",
  display: "swap",
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
