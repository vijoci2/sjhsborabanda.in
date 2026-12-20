"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  { src: "/images/staff/teachers-and-staff-1-medium.webp", height: 655, caption: "Primary School Staff", alt: "St. Joseph’s teachers, staff and school leaders gathered in three rows" },
  { src: "/images/staff/teachers-and-staff-2-retouched.webp", height: 738, caption: "High School Staff", alt: "St. Joseph’s teachers, staff and school leaders gathered in four rows" }
];

export function StaffPhotoGallery() {
  const viewer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<(typeof photos)[number] | null>(null);

  return (
    <>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <button type="button" aria-label={`Open ${photo.caption} photo full screen`} className="focus-ring block w-full cursor-zoom-in rounded-lg"
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setSelected(photo);
                viewer.current?.showModal();
              }}>
              <Image src={photo.src} alt={photo.alt} width={1536} height={photo.height} unoptimized className="h-auto w-full rounded-lg" />
            </button>
            <figcaption className="mt-3 text-base font-semibold text-navy">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={viewer} aria-label={selected ? `${selected.caption} photo` : "Staff photo"} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-slate-950 p-0 text-white backdrop:bg-slate-950"
        onClose={() => { setSelected(null); trigger.current?.focus(); }}>
        <div className="flex h-full flex-col">
          <div className="flex justify-end p-3">
            <button type="button" className="rounded border border-white/50 px-4 py-2 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" onClick={() => viewer.current?.close()}>Close</button>
          </div>
          <div className="relative min-h-0 flex-1 pb-3">
            {selected && <Image src={selected.src} alt={selected.alt} fill sizes="100vw" unoptimized className="object-contain" />}
          </div>
        </div>
      </dialog>
    </>
  );
}
