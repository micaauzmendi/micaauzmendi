import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/site";
import { HomePageContent } from "@/components/pages/HomePageContent";
import { getDictionary } from "@/data/dictionaries";
import { getCaseImagesMap } from "@/lib/caseImages";

const dict = getDictionary("en");
const caseImages = getCaseImagesMap(dict.projects.map((project) => project.id));

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    locale: "en_US",
    // Next no fusiona openGraph con el layout: si lo sobreescribimos acá,
    // hay que repetir la imagen o el preview del link se queda sin foto.
    images: [
      {
        url: SHARE_IMAGE,
        width: 1200,
        height: 630,
        alt: dict.meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta.title,
    description: dict.meta.description,
    images: [SHARE_IMAGE],
  },
};

export default function HomePageEn() {
  return <HomePageContent dict={dict} caseImages={caseImages} />;
}
