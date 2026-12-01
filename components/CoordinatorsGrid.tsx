import { SmartImage } from "@/components/UI/SmartImage";

type Coordinator = {
  name: string;
  role: string;
  classes: string;
  qualification: string;
  experience: string;
  bio: string;
  photo?: string;
};

// Public profile text verified from the individual, consented coordinator forms.
const coordinators: Coordinator[] = [
  {
    name: "V Sharada Reddy",
    photo: "/images/coordinators/v-sharada-reddy.jpg",
    role: "Coordinator",
    classes: "Classes IX & X",
    qualification: "M.Sc., B.Ed.",
    experience: "24 years",
    bio: "An experienced Social Studies teacher who makes concepts accessible through interactive teaching, practical examples and classroom management, nurturing critical thinking and values."
  },
  {
    name: "Shahana Begum",
    photo: "/images/coordinators/shahana-begum.jpg",
    role: "Coordinator",
    classes: "Classes V & VI",
    qualification: "Pursuing B.Ed.",
    experience: "6 years",
    bio: "A floor coordinator linking teachers, students and parents, supporting a disciplined and supportive learning environment."
  },
  {
    name: "Tabassum Sultana",
    photo: "/images/coordinators/tabassum-sultana.jpg",
    role: "Coordinator",
    classes: "Classes VII & VIII",
    qualification: "B.Com., D.Ed.",
    experience: "16 years",
    bio: "Experienced in teaching, classroom management and academic activities, supporting a positive environment through teamwork, communication and student-centred teaching."
  },
  {
    name: "Marupaka Jayasree",
    photo: "/images/coordinators/marupaka-jayasree.jpg",
    role: "Coordinator",
    classes: "UKG, Classes I, III, IV, V & VI",
    qualification: "B.Ed.",
    experience: "25 years",
    bio: "A general coordinator supporting students, teachers and parents."
  }
];

export function CoordinatorsGrid() {
  return (
    <section className="section-y border-b border-slate-200 bg-white" aria-labelledby="coordinators-heading">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Meet our team</p>
            <h2 id="coordinators-heading">Our Coordinators</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {coordinators.map((coordinator) => (
            <article key={coordinator.name} className="leadership-card">
              {coordinator.photo ? (
                <SmartImage src={coordinator.photo} alt={coordinator.name} fallbackLabel="Coordinator" className="mx-auto mt-5 h-[140px] w-[112px] flex-none rounded-md bg-mist object-contain" />
              ) : (
                <div className="mx-auto mt-5 h-[140px] w-[112px] flex flex-none items-center justify-center rounded-md bg-mist text-navy" aria-hidden="true">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <circle cx="32" cy="22" r="11" /><path d="M12 54c1-12 8-18 20-18s19 6 20 18" />
                  </svg>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <p className="eyebrow">{coordinator.role}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-navy">{coordinator.name}</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-navy">{coordinator.classes}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{coordinator.qualification}</p>
                <p className="mt-1 text-sm font-medium leading-6 text-slate-600">Experience: {coordinator.experience}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{coordinator.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
