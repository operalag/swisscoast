import { landmarks, type LandmarkKey } from "@/data/landmarks";

const shown: LandmarkKey[] = ["zurich", "lavaux", "interlaken", "bernina"];

/** Photo band of Swiss landmarks: where the company works and what it stands for. */
const SwissLandmarks = () => (
  <section className="bg-background py-16 sm:py-24" aria-label="Engineered in Switzerland">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="label-caps text-primary mb-4">ENGINEERED IN SWITZERLAND</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">
            Built where precision, neutrality and public trust are part of daily life
          </h2>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {shown.map((key) => {
            const photo = landmarks[key];
            return (
              <li key={key} className="group relative overflow-hidden rounded-lg shadow-elegant aspect-[3/4]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-12">
                  <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="label-caps text-snow text-xs">
                    {photo.place}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default SwissLandmarks;
