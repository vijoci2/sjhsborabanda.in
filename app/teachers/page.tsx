import type { Metadata } from "next";
import { StaffPhotoGallery } from "@/components/StaffPhotoGallery";

export const metadata: Metadata = { title: "Our Teachers" };

export default function TeachersPage() {
  return (
    <>
      <section className="page-intro">
        <div className="site-container">
          <p className="eyebrow">Meet our team</p>
          <h1>Our Teachers</h1>
          <p>Meet the teachers and staff of St. Joseph’s High School.</p>
        </div>
      </section>
      <section aria-label="Teachers and staff" className="section-y bg-white">
        <div className="site-container">
          <div className="max-w-3xl space-y-4 leading-8 text-slate-600">
            <p>Some of our longest-serving teachers have been with St. Joseph’s High School for about 25 years. Others have given 10, 11 or 15 years of service. Year after year, they have helped children settle into school, kept track of their progress and given extra time to those who needed it. Their patience and care have helped shape generations of students.</p>
            <p>Our teachers care about how children grow, not just how they score. They explain a difficult idea again, encourage students to ask questions and help them find the confidence to try after a setback. Alongside academics, they make room for sports, creative work and teamwork. They teach honesty, kindness, respect and responsibility through the choices students make every day, helping them grow into thoughtful, responsible citizens.</p>
            <p>Some of our former students have gone on to become doctors and engineers, and many have built careers in other fields. The encouragement, study habits and confidence they gained at school helped lay the foundation for those achievements. We are grateful to the teachers whose steady work made a difference in so many lives.</p>
          </div>
          <StaffPhotoGallery />
        </div>
      </section>
    </>
  );
}
