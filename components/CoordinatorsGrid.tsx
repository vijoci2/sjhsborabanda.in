import { SmartImage } from "@/components/UI/SmartImage";

type Coordinator = {
  name: string;
  role: string;
  classes?: string;
  joined?: string;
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
    role: "Social Studies Teacher, Coordinator & Building In-Charge",
    classes: "Classes IX & X",
    qualification: "M.Sc., B.Ed.",
    experience: "24 years",
    bio: "An experienced Social Studies teacher who brings discipline, dedication and strong leadership to the classroom, fostering a respectful learning environment."
  },
  {
    name: "Shahana Begum",
    photo: "/images/coordinators/shahana-begum.jpg",
    role: "Middle School Coordinator",
    classes: "Classes V & VI",
    qualification: "Pursuing B.Ed.",
    experience: "6 years",
    joined: "2023",
    bio: "Serving St. Joseph’s High School since 2023 as Middle School Coordinator, Mrs. Shahana Begum brings strong leadership qualities combined with discipline and consistent hard work. Known for managing responsibilities with effortless ease, she provides clear direction while coordinating and guiding fellow teachers with a warm, approachable attitude. Her balanced blend of structure and friendliness fosters a supportive, productive environment across her classes and team."
  },
  {
    name: "Mrs. Tabassum Begum",
    photo: "/images/coordinators/tabassum-sultana.jpg",
    role: "Science Teacher & Middle School Coordinator",
    classes: "Classes VII & VIII",
    qualification: "B.Com., D.Ed.",
    experience: "16 years",
    joined: "2011",
    bio: "Serving St. Joseph’s High School since 2011, Mrs. Tabassum Begum combines strong observation skills with easy adaptability to new technology. She manages middle school events, fosters friendly teamwork among faculty, and handles stressful situations with calm dedication and efficiency."
  },
  {
    name: "Marupaka Jayasree",
    photo: "/images/coordinators/marupaka-jayasree.jpg",
    role: "Coordinator & Building In-Charge",
    classes: "UKG & Class I",
    qualification: "B.Ed.",
    experience: "25 years",
    joined: "2000",
    bio: "A trusted mentor who brings integrity, discipline and organisation to her work, supporting admissions and student safety at dispersal."
  },
  {
    name: "Nakka Geetha",
    photo: "/images/coordinators/nakka-geetha.jpg",
    role: "Fee Collection In-Charge",
    classes: "Nursery to Class X",
    qualification: "B.A.",
    experience: "29 years",
    joined: "1997",
    bio: "Serving St. Joseph’s High School since 1997, Mrs. Geetha is praised for her unquestionable sincerity, accuracy, and tireless dedication. She manages fee collections across classes and supports parents with polite, dependable service, leaving a distinct mark of excellence on her work."
  },
  {
    name: "Jyothi Kumari",
    photo: "/images/coordinators/jyothi-kumari.jpg",
    role: "Pre-Primary Coordinator & Building In-Charge",
    classes: "Nursery & LKG",
    qualification: "B.Ed.",
    experience: "36 years",
    joined: "1992",
    bio: "Known for her regularity, punctuality and calm approach, she patiently answers parents’ and students’ queries."
  },
  {
    name: "Sameena Begum",
    photo: "/images/coordinators/sameena-begum.jpg",
    role: "Office Coordinator",
    qualification: "M.A.",
    experience: "3 years",
    bio: "With three years of dedicated service, she handles administrative responsibilities efficiently. Soft-spoken and approachable, she assists parents and supports the smooth day-to-day functioning of the school office."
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
                {coordinator.classes ? <p className="mt-2 text-sm font-semibold leading-6 text-navy">{coordinator.classes}</p> : null}
                <p className="mt-1 text-sm leading-6 text-slate-600">{coordinator.qualification}</p>
                <p className="mt-1 text-sm font-medium leading-6 text-slate-600">Experience: {coordinator.experience}</p>
                {coordinator.joined ? <p className="mt-1 text-sm leading-6 text-slate-600">Joined: {coordinator.joined}</p> : null}
                <p className="mt-3 text-sm leading-6 text-slate-600">{coordinator.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
