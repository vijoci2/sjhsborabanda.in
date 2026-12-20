import type { Metadata } from "next";
import { CoordinatorsGrid } from "@/components/CoordinatorsGrid";

export const metadata: Metadata = { title: "Our Coordinators" };

export default function CoordinatorsPage() {
  return (
    <>
      <section className="page-intro">
        <div className="site-container">
          <p className="eyebrow">Meet our team</p>
          <h1>Our Coordinators</h1>
          <p>Meet the team that supports students, teachers, and families across our school.</p>
        </div>
      </section>
      <CoordinatorsGrid />
    </>
  );
}
