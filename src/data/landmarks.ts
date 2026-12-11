import zermatt from "@/assets/swiss/zermatt-matterhorn.jpg.asset.json";
import interlaken from "@/assets/swiss/interlaken-aerial.jpg.asset.json";
import lavaux from "@/assets/swiss/lavaux-lake-geneva.jpg.asset.json";
import zurich from "@/assets/swiss/zurich-st-peter-limmat.jpg.asset.json";
import bern from "@/assets/swiss/bern-old-town.jpg.asset.json";
import bernina from "@/assets/swiss/bernina-railway-snow.jpg.asset.json";

/** Swiss landmark photos (Pexels licence, free to use). Used as hero and section backdrops. */
export interface Landmark {
  src: string;
  place: string;
  alt: string;
  sourceUrl: string;
}

const pexels = (id: number) => `https://www.pexels.com/photo/${id}/`;

export const landmarks = {
  matterhorn: { src: zermatt.url, place: "Matterhorn, Zermatt", alt: "The Matterhorn above Zermatt under a blue sky", sourceUrl: pexels(19244970) },
  interlaken: { src: interlaken.url, place: "Interlaken, Bernese Oberland", alt: "Interlaken between Lake Thun and Lake Brienz, seen from above", sourceUrl: pexels(37995173) },
  lavaux: { src: lavaux.url, place: "Lavaux, Lake Geneva", alt: "Vineyard terraces and a historic house on the shore of Lake Geneva", sourceUrl: pexels(41103332) },
  zurich: { src: zurich.url, place: "Limmat and St. Peter, Zurich", alt: "St. Peter's church tower above the old town of Zurich on the Limmat", sourceUrl: pexels(40772223) },
  bern: { src: bern.url, place: "Old Town, Bern", alt: "Arcaded old town of Bern with the cathedral tower", sourceUrl: pexels(34872244) },
  bernina: { src: bernina.url, place: "Bernina line, Graubünden", alt: "A red Rhaetian Railway train crossing the snowy Bernina pass", sourceUrl: pexels(12516108) },
} satisfies Record<string, Landmark>;

export type LandmarkKey = keyof typeof landmarks;
