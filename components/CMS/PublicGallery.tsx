"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { cmsApi } from "@/lib/appsScriptApi";
import {
  fallbackAlbums,
  fallbackGalleryPhotos,
  formatCmsDate
} from "@/lib/cmsFallback";
import type { GalleryAlbum, GalleryPhoto, PhotoPage } from "@/types/cms";
import { SmartImage } from "@/components/UI/SmartImage";

export function PublicGalleryAlbums() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>(fallbackAlbums);
  const [message, setMessage] = useState("");

  useEffect(() => {
    cmsApi.getPublishedAlbums().then((response) => {
      if (response.success && response.data?.albums?.length) {
        setAlbums(response.data.albums);
      } else if (!response.success && response.errorCode !== "CMS_NOT_CONFIGURED") {
        setMessage(response.message);
      }
    });
  }, []);

  return (
    <div className="grid gap-6">
      {message ? (
        <div className="rounded-lg border border-gold/30 bg-gold/10 p-4 text-sm text-navy">
          {message}
        </div>
      ) : null}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {albums.length ? (
          albums.map((album) => (
            <article
              key={album.ALBUM_ID}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lift"
            >
              {album.COVER_PHOTO_URL ? (
                <SmartImage
                  src={album.COVER_PHOTO_URL}
                  alt={album.TITLE}
                  fallbackLabel="Album"
                  className="aspect-[3/2] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[3/2] w-full items-center justify-center bg-gradient-to-br from-navy to-navy-dark p-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
                  Shared Album
                </div>
              )}
              <div className="p-5">
                <p className="text-sm font-bold text-gold">
                  {formatCmsDate(album.ALBUM_DATE)}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-navy">{album.TITLE}</h2>
                <p className="mt-2 leading-7 text-slate-600">{album.DESCRIPTION}</p>
                <p className="mt-3 text-sm font-semibold text-slate-500">
                  {Number(album.PHOTO_COUNT ?? 0) > 0
                    ? `${album.PHOTO_COUNT} photos`
                    : album.DRIVE_FOLDER_URL
                      ? "Shared album link"
                      : "0 photos"}
                </p>
                <Link
                  href={`/gallery/${album.SLUG}`}
                  className="focus-ring mt-5 inline-flex rounded-md bg-navy px-4 py-2 text-sm font-bold text-white"
                >
                  View Album
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600 shadow-sm md:col-span-2 lg:col-span-3">
            No gallery albums have been published yet.
          </div>
        )}
      </div>
    </div>
  );
}

const PAGE_SIZE = 24;
type Batch = { photos: GalleryPhoto[]; meta: PhotoPage | null };

function localPages(photos: GalleryPhoto[]): Batch[] {
  const sorted = photos.slice().sort((a, b) => Number(a.DISPLAY_ORDER) - Number(b.DISPLAY_ORDER));
  const pages: Batch[] = [];
  for (let offset = 0; offset < sorted.length; offset += PAGE_SIZE) {
    const batch = sorted.slice(offset, offset + PAGE_SIZE);
    const nextOffset = offset + batch.length;
    pages.push({
      photos: batch,
      meta: { offset, pageSize: PAGE_SIZE, nextOffset, totalCount: sorted.length, hasMore: nextOffset < sorted.length }
    });
  }
  return pages.length ? pages : [{ photos: [], meta: null }];
}

export function PublicGalleryAlbumDetail({ slug }: { slug: string }) {
  return <AlbumPhotoGallery key={slug} slug={slug} />;
}

function AlbumPhotoGallery({ slug }: { slug: string }) {
  const fallbackAlbum = fallbackAlbums.find((album) => album.SLUG === slug);
  const [album, setAlbum] = useState<GalleryAlbum | null>(fallbackAlbum ?? null);
  const [pages, setPages] = useState<Batch[]>(() =>
    localPages(fallbackAlbum ? fallbackGalleryPhotos : [])
  );
  const [pageIndex, setPageIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [navigationError, setNavigationError] = useState("");
  const [message, setMessage] = useState(fallbackAlbum ? "" : "Loading album...");
  const photosHeading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);
  const { photos, meta: photoPage } = pages[pageIndex] ?? pages[0];
  const canGoNext = pageIndex + 1 < pages.length || Boolean(photoPage?.hasMore);

  useEffect(() => {
    let cancelled = false;
    cmsApi.getAlbumBySlug(slug, { pageSize: PAGE_SIZE }).then((response) => {
      if (cancelled) return;
      const data = response.data;
      if (response.success && data?.album) {
        const firstPhotos = data.photos ?? [];
        setAlbum(data.album);
        setPageIndex(0);
        setPages(data.photoPage
          ? [{ photos: firstPhotos, meta: data.photoPage }]
          : localPages(firstPhotos));
        setActiveIndex(null);
        setMessage("");
      } else if (!fallbackAlbum) {
        setMessage(response.message);
      }
    });
    return () => { cancelled = true; };
  }, [fallbackAlbum, slug]);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    photosHeading.current?.focus({ preventScroll: true });
    photosHeading.current?.scrollIntoView({ block: "start" });
  }, [pageIndex]);

  function showPage(index: number) {
    setNavigationError("");
    setActiveIndex(null);
    shouldFocus.current = true;
    setPageIndex(index);
  }

  async function nextPage() {
    if (!album || !canGoNext || loadingMore) return;
    if (pageIndex + 1 < pages.length) {
      showPage(pageIndex + 1);
      return;
    }
    if (!photoPage?.hasMore) return;

    setNavigationError("");
    setLoadingMore(true);
    try {
      const response = await cmsApi.getAlbumPhotos(album.ALBUM_ID, {
        offset: photoPage.nextOffset,
        pageSize: photoPage.pageSize
      });
      const batch = response.data?.photos ?? [];
      if (!response.success || !batch.length) {
        setNavigationError("The next set of photos couldn’t be loaded. Please try again.");
        return;
      }
      const next = response.data?.photoPage;
      setPages((current) => [...current, {
        photos: batch,
        meta: next && next.nextOffset > photoPage.nextOffset ? next : null
      }]);
      showPage(pageIndex + 1);
    } catch {
      setNavigationError("The next set of photos couldn’t be loaded. Please try again.");
    } finally {
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (activeIndex === null) {
        return;
      }

      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((activeIndex + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, photos.length]);

  const orderedPhotos = useMemo(
    () =>
      photos
        .slice()
        .sort((a, b) => Number(a.DISPLAY_ORDER) - Number(b.DISPLAY_ORDER)),
    [photos]
  );

  if (!album) {
    return (
      <div className="rounded-lg bg-white p-6 text-center text-slate-600 shadow-sm">
        {message || "Album not found."}
      </div>
    );
  }

  const activePhoto = activeIndex !== null ? orderedPhotos[activeIndex] : null;
  const currentIndex = activeIndex ?? 0;

  return (
    <div className="grid gap-8">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">
          {formatCmsDate(album.ALBUM_DATE)}
        </p>
        <h1 className="mt-3 text-4xl font-bold text-navy">{album.TITLE}</h1>
        <p className="mt-3 text-slate-600">{album.LOCATION}</p>
        <p className="mt-5 leading-8 text-slate-700">{album.DESCRIPTION}</p>
        {!orderedPhotos.length && album.DRIVE_FOLDER_URL ? (
          <a
            href={album.DRIVE_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-5 inline-flex rounded-md bg-gold px-4 py-2 text-sm font-bold text-navy"
          >
            Open Original Shared Album
          </a>
        ) : null}
      </div>

      {orderedPhotos.length ? (
        <>
          <div>
            <h2 ref={photosHeading} tabIndex={-1} className="scroll-mt-28 text-xl font-bold text-navy">
              Album Photos
            </h2>
            <p aria-live="polite" className="mt-1 text-sm text-slate-600">
              Page {pageIndex + 1}{photoPage && photoPage.totalCount > 0
                ? ` · Photos ${photoPage.offset + 1}–${photoPage.offset + orderedPhotos.length} of ${photoPage.totalCount}`
                : ""}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy={loadingMore}>
            {orderedPhotos.map((photo, index) => (
              <button
                key={photo.PHOTO_ID}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-sm"
              >
                <SmartImage
                  src={photo.THUMBNAIL_URL || photo.IMAGE_URL}
                  alt={photo.ALT_TEXT || photo.CAPTION || album.TITLE}
                  fallbackLabel="Photo"
                  className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {photo.CAPTION ? (
                  <p className="p-4 text-sm leading-6 text-slate-600">{photo.CAPTION}</p>
                ) : null}
              </button>
            ))}
          </div>
          {pageIndex > 0 || canGoNext ? (
            <nav aria-label="Album photo pages" className="mx-auto grid w-full max-w-lg gap-3">
              {navigationError ? (
                <p role="alert" className="text-center text-sm text-slate-700">{navigationError}</p>
              ) : null}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {pageIndex > 0 ? (
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => showPage(pageIndex - 1)}
                    className="focus-ring min-h-12 rounded-md border border-navy bg-white px-5 py-2 text-sm font-bold text-navy disabled:opacity-60"
                  >
                    Previous Page
                  </button>
                ) : null}
                {canGoNext ? (
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={nextPage}
                    className="focus-ring min-h-12 rounded-md bg-navy px-5 py-2 text-sm font-bold text-white disabled:opacity-60"
                  >
                    {loadingMore ? "Loading photos…" : "Next Page"}
                  </button>
                ) : null}
              </div>
            </nav>
          ) : null}
          {album.DRIVE_FOLDER_URL ? (
            <a href={album.DRIVE_FOLDER_URL} target="_blank" rel="noreferrer"
              className="focus-ring mx-auto text-sm font-semibold text-navy underline underline-offset-4">
              Open Original Shared Album
            </a>
          ) : null}
        </>
      ) : album.DRIVE_FOLDER_URL ? (
        <div className="rounded-lg border border-gold/30 bg-gold/10 p-6 text-center text-navy">
          This shared album could not be displayed inside the website. Use the
          button above to open the original album.
        </div>
      ) : null}

      {activePhoto ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-dark/92 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-full w-full max-w-5xl">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="focus-ring absolute right-0 top-0 z-10 rounded-md bg-white px-3 py-2 text-sm font-bold text-navy"
            >
              Close
            </button>
            <SmartImage
              src={activePhoto.IMAGE_URL}
              alt={activePhoto.ALT_TEXT || activePhoto.CAPTION || album.TITLE}
              fallbackLabel="Photo"
              className="max-h-[82vh] w-full rounded-lg object-contain"
            />
            <div className="mt-3 flex items-center justify-between gap-3 text-white">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (currentIndex - 1 + orderedPhotos.length) % orderedPhotos.length
                  )
                }
                className="focus-ring rounded-md border border-white/30 px-3 py-2 text-sm font-bold"
              >
                Previous
              </button>
              <p className="text-center text-sm">
                {activePhoto.CAPTION}
                {activePhoto.PERSON_NAMES ? (
                  <span className="block text-white/70">
                    {activePhoto.PERSON_NAMES}
                  </span>
                ) : null}
              </p>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((currentIndex + 1) % orderedPhotos.length)
                }
                className="focus-ring rounded-md border border-white/30 px-3 py-2 text-sm font-bold"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
