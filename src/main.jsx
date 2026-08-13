import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { getNextIndex } from "./gallery.mjs";
import "./styles.css";

const baseUrl = import.meta.env.BASE_URL;

const links = [
  ["ABOUT", "index.html#about"],
  ["WORK", "index.html#work"],
  ["RESUME", "index.html#resume"],
  ["CONTACT", "index.html#contact"],
  ["PHOTO", "photography.html"],
];

const photos = [
  { src: `${baseUrl}photos/seals-on-rocks.jpg`, alt: "Seals gathered on rocks beside clear water", caption: "RESTING PLACE", height: "sm:h-[220px]" },
  { src: `${baseUrl}photos/kayaks-at-sea.jpg`, alt: "Kayakers crossing blue water", caption: "CROSSING", height: "sm:h-[250px]" },
  { src: `${baseUrl}photos/sea-lion-ledge.jpg`, alt: "Sea lions resting on a pale coastal ledge", caption: "LEDGE", height: "sm:h-[220px]" },
  { src: `${baseUrl}photos/seabirds-at-cliffs.jpg`, alt: "Seabirds gathered on a cliff above the ocean", caption: "CLIFF COLONY", height: "sm:h-[220px]" },
  { src: `${baseUrl}photos/coastal-swell.jpg`, alt: "Ocean surf breaking against a rocky shoreline", caption: "COASTAL SWELL", height: "sm:h-[250px]" },
  { src: `${baseUrl}photos/statue-of-liberty.jpg`, alt: "Statue of Liberty above dark water and a cloudy sky", caption: "LIBERTY", height: "sm:h-[320px]" },
  { src: `${baseUrl}photos/sea-lions-at-cove.jpg`, alt: "Sea lions resting on pale rocks beside a sea cave", caption: "COVE", height: "sm:h-[220px]" },
];

function Navigation({ isPhotography = false }) {
  return <nav className="flex items-center justify-between border-b border-[#55544f] px-5 py-[18px] sm:px-10 lg:px-14" aria-label="Primary navigation">
    <a className="text-[13px] font-bold tracking-[0.12em] transition hover:text-white" href={isPhotography ? "index.html#top" : "#top"}>SERGEI IVANOV</a>
    <div className="flex gap-4 text-xs font-semibold tracking-[0.1em] text-[#d0cfc9] sm:gap-7">
      {links.map(([label, href]) => <a className={isPhotography && label === "PHOTO" ? "text-[#e8e7e2]" : "transition hover:text-[#e8e7e2]"} href={href} aria-current={isPhotography && label === "PHOTO" ? "page" : undefined} key={label}>{label}</a>)}
    </div>
  </nav>;
}

function HomePage() {
  return <div className="overflow-hidden bg-[#20201e]">
    <Navigation />
    <main>
      <section className="relative h-[360px] overflow-hidden border-b border-[#55544f] sm:h-[440px]" id="top">
        <img className="h-full w-full object-cover object-center" src={`${baseUrl}assets/pencil-mountain-hero.png`} alt="Dithered mountain range" />
        <p className="absolute bottom-4 left-5 z-10 text-xs font-light text-white sm:left-10">ALMATY → NEW YORK</p>
        <div className="absolute inset-x-5 top-1/2 z-10 -translate-y-1/2 text-center sm:inset-x-10">
          <p className="text-m font-bold tracking-[0.12em] text-[#deddd7]">Hello there, I'm</p>
          <h1 className="mx-auto mt-4 max-w-[741px] font-display text-6xl leading-none text-[#e8e7e2] [text-shadow:0_2px_18px_#20201e] sm:text-7xl">Sergei</h1>
        </div>
      </section>

      <section className="border-b border-[#55544f] px-5 py-[72px] sm:px-10 lg:px-40 xl:px-70" id="about">
        <h2 className="text-[26px] font-bold leading-8 text-[#e8e7e2]">About.</h2>
        <p className="mt-4 text-[20px] leading-8 text-[#e8e7e2]">Currently, I'm a senior at Stony Brook University studying Technology Systems Management. I enjoy building end-to-end systems and thoughtful digital products, with a focus on clear interfaces and useful automation. Find out more about my work below</p>
      </section>

      <section className="border-b border-[#55544f] px-5 py-10 sm:px-10 lg:px-45 xl:px-70" id="work">
        <div className="flex items-end justify-between gap-6"><div><p className="text-20px font-bold tracking-[0.12em] text-[#deddd7]">SELECTED WORK</p><h2 className="mt-2 text-[26px] font-bold leading-8">Software projects</h2></div></div>
        <div className="mt-[22px] text-[22px] border-t border-[#55544f]">
          <Project name="StrikeFeed App" description="- Mobile app focused on connecting fishing enthusiasts.
- Features public catch map, social feed, and weather forecasting
- Published on App Store and Play Store" tags="REACT NATIVE | EXPO | POCKETBASE" />
          <Project name="New Candidate Hiring Automation | Azumi Staff LLC" description={<>- Agentic automation built on n8n to chat with new candidates while collecting resumes, videos, and compliance documents.<br />- Supported by Gemini AI and hosted on Ubuntu</>} tags="AGENTIC ENGINEERING" />
        </div>
      </section>

      <section className="px-5 pb-10 pt-[72px] sm:px-10 lg:px-40 xl:px-70" id="hobbies">
        <div className="mx-auto grid max-w-[36rem] items-start gap-10 sm:grid-cols-2 sm:gap-8">
          <div>
            <h2 className="text-[26px] font-bold leading-8 text-[#e8e7e2]">Hobbies</h2>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-[20px] leading-8 text-[#d0cfc9]">
              <li>Fishing</li>
              <li>Sailing - competed at the collegiate level</li>
              <li>Photography</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[26px] font-bold leading-8 text-[#e8e7e2]">Interests</h2>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-[20px] leading-8 text-[#d0cfc9]">
              <li>Neuroscience</li>
              <li>Learning philosophy, currently reading Rousseau - The Social Contract</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="border-t border-[#55544f] px-5 py-[72px] sm:px-10 lg:px-40 xl:px-70" id="resume">
        <div className="mx-auto grid max-w-[35rem] items-start gap-10 sm:grid-cols-2 sm:gap-16">
          <div>
            <a className="mt-5 inline-flex border border-[#d0cfc9] px-2 py-3 text-xs font-bold tracking-[0.1em] text-[#e8e7e2] transition hover:border-[#e8e7e2] hover:bg-[#e8e7e2] hover:text-[#20201e]" href={`${baseUrl}resume.pdf`} target="_blank" rel="noreferrer">
              VIEW RESUME ↗
            </a>
          </div>
          <div id="contact">
            <p className="text-[26px] font-bold leading-6 text-[#deddd7]">Contacts</p>
            <div className="mt-5 grid gap-3 text-base font-semibold leading-5">
              <a className="w-fit text-[#e8e7e2] opacity-70 transition hover:opacity-100" href="mailto:sergei.ivanov@stonybrook.edu">School email</a>
              <a className="w-fit text-[#e8e7e2] opacity-70 transition hover:opacity-100" href="mailto:serg.ivnv05@gmail.com">Personal email</a>
              <a className="w-fit text-[#e8e7e2] opacity-70 transition hover:opacity-100" href="https://github.com/sergei4k" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="w-fit text-[#e8e7e2] opacity-70 transition hover:opacity-100" href="https://www.linkedin.com/in/sergeivanov123/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>;
}

function Project({ name, description, tags }) {
  return <article className="flex flex-col justify-between gap-4 border-b border-[#55544f] py-4 sm:flex-row sm:gap-8"><div><h3 className="text-lg font-semibold leading-[22px]">{name}</h3><p className="mt-1 whitespace-pre-wrap text-[20px] leading-8 text-[#d0cfc9]">{description}</p></div><p className="shrink-0 text-[15px] font-semibold leading-4 text-[#d0cfc9]">{tags}</p></article>;
}

function PhotographyPage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const triggerRef = useRef(null);
  const open = (index, trigger) => {
    triggerRef.current = trigger;
    setActiveIndex(index);
  };
  const close = () => {
    setActiveIndex(null);
    triggerRef.current?.focus();
  };
  const move = (direction) => setActiveIndex((index) => getNextIndex(index, direction, photos.length));
  return (
    <>
      <Navigation isPhotography />
      <main className="px-5 pb-14 pt-10 sm:px-10 lg:px-[72px] lg:pt-[50px]">
        <section id="photography">
          <header className="flex flex-col items-start gap-3 pb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <h1 className="font-display text-6xl leading-[64px]">Photo</h1>
            <p className="max-w-[19rem] text-left text-base leading-6 sm:max-w-none sm:text-right sm:text-xl lg:text-3xl">
              Shot on FUJIFILM X100V and T50
            </p>
          </header>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-24 xl:px-40" aria-label="Photography gallery">
            {photos.map((photo, index) => (
              <PhotoCard
                photo={photo}
                index={index}
                onOpen={open}
                key={photo.src}
              />
            ))}
          </div>
        </section>
        <p className="px-40 py-10">More coming soon...</p>
      </main>
      <GalleryDialog activeIndex={activeIndex} onClose={close} onMove={move} />
    </>
  );
}

function PhotoCard({ photo, index, onOpen }) {
  return <figure className="group"><button className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#deddd7]" type="button" onClick={(event) => onOpen(index, event.currentTarget)} aria-label={`View ${photo.caption} full screen`}><img className={`h-[220px] w-full object-cover transition duration-300 group-hover:opacity-85 ${photo.height}`} src={photo.src} alt={photo.alt} /></button><figcaption className="mt-2 text-xs font-semibold tracking-[0.08em] text-[#d0cfc9]">{photo.caption}</figcaption></figure>;
}

function GalleryDialog({ activeIndex, onClose, onMove }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchStart = useRef(null);
  useEffect(() => { const dialog = dialogRef.current; if (activeIndex === null) { if (dialog?.open) dialog.close(); return; } if (!dialog.open) dialog.showModal(); closeRef.current?.focus(); }, [activeIndex]);
  const photo = activeIndex === null ? null : photos[activeIndex];
  return <dialog className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black/95 p-0 text-[#e8e7e2] backdrop:bg-black/85" ref={dialogRef} onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={(event) => { if (event.key === "ArrowLeft") onMove(-1); if (event.key === "ArrowRight") onMove(1); }} onTouchStart={(event) => { touchStart.current = event.changedTouches[0].screenX; }} onTouchEnd={(event) => { if (touchStart.current === null) return; const distance = event.changedTouches[0].screenX - touchStart.current; if (Math.abs(distance) >= 48) onMove(distance < 0 ? 1 : -1); touchStart.current = null; }} aria-labelledby="gallery-viewer-caption"><div className="relative flex h-full items-center justify-center p-4 sm:p-8"><button className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center border border-white/40 bg-black/60 text-2xl transition hover:bg-white hover:text-black" type="button" ref={closeRef} onClick={onClose} aria-label="Close full screen gallery">×</button><button className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/40 bg-black/60 text-3xl transition hover:bg-white hover:text-black sm:left-6" type="button" onClick={() => onMove(-1)} aria-label="Previous photo">‹</button>{photo && <img className="max-h-[calc(100dvh-7rem)] max-w-full object-contain" src={photo.src} alt={photo.alt} />}<button className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-white/40 bg-black/60 text-3xl transition hover:bg-white hover:text-black sm:right-6" type="button" onClick={() => onMove(1)} aria-label="Next photo">›</button><p className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/75 px-3 py-1 text-xs font-semibold tracking-[0.08em]" id="gallery-viewer-caption">{photo?.caption}</p></div></dialog>;
}

const isPhotography = window.location.pathname.endsWith("photography.html");
createRoot(document.getElementById("root")).render(<StrictMode>{isPhotography ? <PhotographyPage /> : <HomePage />}</StrictMode>);
