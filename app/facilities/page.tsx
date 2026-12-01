import Image from "next/image";
import type { Metadata } from "next";
import { SectionTitle } from "@/components/UI/SectionTitle";
import { SmartImage } from "@/components/UI/SmartImage";
import { facilities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Explore the classrooms, digital learning spaces, play areas, and activities at St. Joseph's High School."
};

const gamesPhotos = [
  { name: "board-games", alt: "Students sitting in small groups around carrom boards and puzzles" },
  { name: "carrom", alt: "Four classmates taking turns at a carrom board" },
  { name: "peg-puzzles", alt: "Children placing wooden pegs and matching puzzle pieces" },
  { name: "indoor-play", alt: "Children playing on the climbing frame, seesaws and slide" },
  { name: "seesaws", alt: "Two pairs of children balancing on colourful seesaws" },
  { name: "playroom", alt: "A wide view of the indoor play area with children on the play equipment" },
  { name: "roundabout", alt: "Classmates sharing the roundabout beside the climbing frame" },
  { name: "slide", alt: "A child coming down the blue slide while classmates play nearby" }
];

export default function FacilitiesPage() {
  return (
    <>
      <section className="bg-navy py-20 text-white">
        <div className="site-container max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Facilities
          </h1>
          <p className="mt-6 text-xl leading-8 text-white/78">
            Spaces designed to support classroom learning, practical exposure,
            activity, culture, and campus safety.
          </p>
        </div>
      </section>

      <section id="school-buildings" className="section-y scroll-mt-24 bg-white">
        <div className="site-container">
          <SectionTitle title="Our School Buildings" />
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {[
              { name: "school-front", alt: "Front view of St. Joseph’s High School with its sign above the balconies" },
              { name: "school-balconies", alt: "St. Joseph’s School building with arched balconies and the school name along the roof" }
            ].map((photo) => (
              <Image key={photo.name} src={`/images/campus-life/${photo.name}.webp`}
                alt={photo.alt} width={708} height={photo.name === "school-front" ? 856 : 1090}
                sizes="(min-width: 640px) 440px, 92vw"
                className="h-80 w-full rounded-lg bg-mist object-contain sm:h-96" />
            ))}
          </div>
        </div>
      </section>

      <section id="indoor-games" className="section-y scroll-mt-24 bg-mist">
        <div className="site-container">
          <SectionTitle title="Indoor Games and Play"
            description="Around the carrom board, children take turns, line up a shot and judge how hard to flick the striker. Peg games and picture puzzles give them time to try a different piece or work out a pattern with a friend. In the play area, they climb, slide and learn to balance a seesaw with a partner." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gamesPhotos.map((photo) => (
              <a key={photo.name} href={`/images/campus-life/${photo.name}.webp`}
                className="focus-ring block overflow-hidden rounded-lg bg-white">
                <Image src={`/images/campus-life/${photo.name}.webp`} alt={photo.alt}
                  width={640} height={480} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
                  className="aspect-[4/3] h-auto w-full object-contain" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="site-container">
          <SectionTitle
            title="Campus Facilities"
            description="Explore our classrooms, play spaces, and the places where students learn together."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <article
                key={facility.title}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-lift"
              >
                <SmartImage
                  src={facility.image}
                  alt={facility.title}
                  fallbackLabel={facility.title}
                  className="aspect-[3/2] w-full bg-mist object-contain"
                />
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-navy">{facility.title}</h2>
                  <p className="mt-3 leading-7 text-slate-600">
                    {facility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
