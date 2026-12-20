import type { Metadata } from "next";
import Image from "next/image";
import { CoordinatorsGrid } from "@/components/CoordinatorsGrid";
import { LeadershipGrid } from "@/components/LeadershipGrid";
import { SchoolCampuses } from "@/components/SchoolCampuses";
import { SmartImage } from "@/components/UI/SmartImage";
import { historyTimeline, homeCopy, school } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet our leadership and discover St. Joseph's High School, serving Borabanda since 1992."
};

export default function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div className="site-container">
          <p className="eyebrow">Our story</p>
          <h1>About St. Joseph's</h1>
          <p>A school community built on learning, character, and care. Serving families in Borabanda since {school.establishedYear}.</p>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="site-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <figure>
            <div className="about-group-photo">
              <Image src="/images/leadership-group.jpg" alt="St. Joseph's leadership: Maram Vijaya Prasad, Kakumanu Nirmala Mary, Maram Vijoci Dev, and Kakumanu Swarna Ravali" width={5568} height={3712} sizes="(min-width: 1024px) 820px, 132vw" priority />
            </div>
            <figcaption className="mt-4 text-sm leading-6 text-slate-600">Our school leadership, united by a commitment to education.</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Since 1992</p>
            <h2 className="section-headline mt-3">Education with Purpose</h2>
            <p className="mt-5 leading-8 text-slate-600">{homeCopy.body}</p>
            <blockquote className="mt-6 border-l-4 border-gold pl-5 text-xl font-medium leading-8 text-navy">{school.philosophy}</blockquote>
          </div>
        </div>
      </section>
      <SchoolCampuses />
      <section className="section-y bg-white" id="heritage">
        <div className="site-container grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">Our heritage</p>
            <h2 className="mt-3 text-3xl font-bold text-navy">The Maram Joji Educational Trust</h2>
            <SmartImage src="/images/heritage/maram-joji.jpg" alt="Sri Maram Joji, Best Teacher Award recipient (1988)" className="mt-5 h-[180px] w-[144px] rounded-md bg-mist object-contain" />
            <p className="mt-5 leading-8 text-slate-600">{homeCopy.heritage}</p>
            <p className="mt-4 leading-8 text-slate-600">{homeCopy.philosophy}</p>
          </div>
          <div>
            <p className="eyebrow">Our foundation</p>
            <h2 className="mt-3 text-3xl font-bold text-navy">Discipline, Integrity, Accountability</h2>
            <p className="mt-5 leading-8 text-slate-600">{homeCopy.founding}</p>
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="text-2xl font-bold text-navy">Late Sri Kakumanu Innaiah</h3>
              <SmartImage src="/images/heritage/kakumanu-innaiah.jpg" alt="Late Sri Kakumanu Innaiah" className="mt-4 h-[180px] w-[144px] rounded-md bg-mist object-contain" />
              <p className="mt-2 text-sm font-semibold leading-6 text-navy">Director, St. Joseph’s Educational Trust (1992–2012)</p>
              <p className="mt-4 leading-8 text-slate-600">A former Union Bank Manager whose belief in education as the true catalyst for social change led him to support the establishment of St. Joseph’s High School in 1992. Providing vital financial backing and inspiring the next generation, he helped the institution uplift and educate the community of Habeeb Fatima Nagar.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-y border-y border-slate-200 bg-mist" id="leadership">
        <div className="site-container">
          <div className="section-heading"><div><p className="eyebrow">Meet our team</p><h2>Our Leadership</h2></div></div>
          <LeadershipGrid />
        </div>
      </section>
      <CoordinatorsGrid />
      <section id="staff" aria-labelledby="staff-heading" className="section-y border-b border-slate-200 bg-mist">
        <div className="site-container">
          <p className="eyebrow">Meet our team</p>
          <h2 id="staff-heading" className="section-headline mt-2">Our Teachers and Staff</h2>
          <p className="mt-5 max-w-4xl leading-8 text-slate-600">
            It takes courage to read aloud for the first time or explain a project to visitors at our Maths Fair. At St. Joseph’s, our teachers give children time to practise, ask questions and try again. From Nursery to Class X, our coordinators and office staff work alongside teachers to keep families involved in each Josephite’s progress.
          </p>
          <div className="mt-8 grid gap-6">
            {[
              { src: "/images/staff/teachers-and-staff-1.webp", height: 655, alt: "St. Joseph’s teachers and school leaders gathered in three rows in the school hall" },
              { src: "/images/staff/teachers-and-staff-2.webp", height: 738, alt: "A second group of teachers and staff with the school leadership in four rows" }
            ].map((photo, index) => (
              <a key={photo.src} href={photo.src} className="focus-ring group block rounded-lg">
                <Image src={photo.src} alt={photo.alt} width={1536} height={photo.height} unoptimized className="h-auto w-full rounded-lg" />
                <span className="mt-2 flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-600">Staff photo {index + 1} of 2</span>
                  <span className="inline-flex items-center gap-2 font-semibold text-navy group-hover:underline">
                    View full size
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" />
                    </svg>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="site-container">
          <div className="section-heading"><div><p className="eyebrow">Beyond the classroom</p><h2>Space to Learn, Play, and Belong</h2></div></div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { image: "/images/gallery/gallery-3.jpg", title: "Learning through activity" },
              { image: "/images/gallery/gallery-2.jpg", title: "Thinking, sharing, playing" },
              { image: "/images/gallery/gallery-1.jpg", title: "Growing together" }
            ].map((item) => (
              <figure key={item.image}>
                <SmartImage src={item.image} alt={item.title} className="aspect-[3/2] w-full rounded-lg object-contain" />
                <figcaption className="mt-4 font-semibold text-navy">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y border-t border-slate-200 bg-mist">
        <div className="site-container">
          <div className="section-heading"><div><p className="eyebrow">Our journey</p><h2>Built on a Lasting Foundation</h2></div></div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {historyTimeline.map((item) => (
              <article key={item.year} className="border-t-2 border-gold pt-5">
                <p className="text-sm font-semibold text-slate-600">{item.year}</p>
                <h3 className="mt-3 text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
