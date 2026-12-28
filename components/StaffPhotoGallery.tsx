"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  { src: "/images/staff/primary.webp", height: 902,
    background: "polygon(0 8.9%, 100% 8.9%, 100% 11%, 91% 12%, 78% 13%, 72% 14%, 66% 12%, 62% 12%, 56% 14%, 50% 15%, 42% 13%, 35% 9.5%, 29% 10%, 22% 10%, 16% 9.2%, 14% 9.2%, 13% 18%, 11% 27%, 8% 40%, 5% 43%, 2% 54%, 0 78%)", caption: "Primary School Staff", alt: "St. Joseph’s teachers, staff and school leaders gathered in three rows" },
  { src: "/images/staff/high.webp", height: 1004,
    background: "polygon(0 9%, 100% 9%, 100% 45%, 96% 39%, 91% 29%, 88% 28%, 85% 10%, 76% 10%, 72% 11%, 70% 11%, 48% 10%, 45% 15%, 39% 13%, 32% 12%, 27% 15%, 19% 12%, 16% 14%, 13% 26%, 9% 30%, 6% 47%, 2% 60%, 0 80%)", caption: "High School Staff", alt: "St. Joseph’s teachers, staff and school leaders gathered in four rows" }
];

type StaffPhoto = (typeof photos)[number];

function GroupPhoto({ photo, expanded = false }: { photo: StaffPhoto; expanded?: boolean }) {
  return (
    <span className="relative block w-full overflow-hidden rounded-lg"
      style={expanded ? { maxWidth: `calc(100cqh * 1920 / ${photo.height})` } : undefined}>
      <Image src={photo.src} alt={photo.alt} width={1920} height={photo.height} unoptimized className="block h-auto w-full" />
      {photo.src === "/images/staff/primary.webp" && (
        <span className="absolute inset-x-0 top-0 flex h-[8.85%] items-center justify-center bg-white" style={{ containerType: "inline-size" }}>
          <span className="whitespace-nowrap font-sans text-[2.65cqw] font-medium leading-none text-[#ed0019]">
            ST. JOSEPH’S PRIMARY SCHOOL (2026-27) STAFF
          </span>
        </span>
      )}
      {!expanded && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0"
          style={{ clipPath: photo.background }}>
          <span className="absolute inset-0 backdrop-blur-[2px]" />
        </span>
      )}
    </span>
  );
}

export function StaffPhotoGallery() {
  const viewer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<StaffPhoto | null>(null);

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
              <GroupPhoto photo={photo} />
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
          <div className="mb-3 flex min-h-0 flex-1 items-center justify-center" style={{ containerType: "size" }}>
            {selected && <GroupPhoto photo={selected} expanded />}
          </div>
        </div>
      </dialog>
    </>
  );
}
