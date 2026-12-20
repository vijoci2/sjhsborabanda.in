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
          <p className="max-w-3xl leading-8 text-slate-600">
            It takes courage to read aloud for the first time or explain a project to visitors at our Maths Fair. At St. Joseph’s, our teachers give children time to practise, ask questions and try again. From Nursery to Class X, our support staff work alongside teachers to keep the school day running smoothly.
          </p>
          <StaffPhotoGallery />
        </div>
      </section>
    </>
  );
}
