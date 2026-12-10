"use client";

import { motion } from "framer-motion";
import AlbumPage, { AlbumContents } from "./AlbumPage";
import { useAlbumNavigation } from "./useAlbumNavigation";
import styles from "./DocumentationSection.module.css";

const edgeClass = "absolute inset-y-3 z-10 hidden w-[min(12%,4rem)] cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-rose-800 md:block";
const turnEase = [0.42, 0.02, 0.22, 1];

export default function DocumentationSection() {
  const album = useAlbumNavigation(pages.length);
  const { bookEvents, leftIndex, rightIndex, sheet } = album;

  return (
    <section id="documentation" aria-labelledby="documentation-heading" data-scroll-reveal="0" className="mx-auto w-full max-w-[65rem] px-4 pb-16 text-slate-50 sm:px-6">
      <h2 id="documentation-heading" className="mb-6 text-center text-[clamp(1.875rem,5vw,2.5rem)] font-semibold">
        Documentation
      </h2>

      <div {...bookEvents} className={`${styles.book} relative isolate mx-auto grid w-full overflow-hidden`} role="group" aria-label="Documentation photo album" tabIndex={0}>
        <div className="hidden min-w-0 md:grid">
          {leftIndex < 0 ? (
            <AlbumContents pages={pages} index={Math.max(0, album.index)} turning={Boolean(sheet)} onSelect={album.openPage} />
          ) : (
            <AlbumPage page={pages[leftIndex]} number={leftIndex + 1} side="left" />
          )}
        </div>

        <div className={`${styles.pageStack} relative grid min-w-0`}>
          {rightIndex < 0 ? (
            <AlbumContents pages={pages} index={album.index} turning={Boolean(sheet)} onSelect={album.openPage} />
          ) : (
            <AlbumPage page={pages[rightIndex]} number={rightIndex + 1} />
          )}
          {sheet && (
            <motion.div
              aria-hidden="true"
              className={`${styles.sheet} pointer-events-none absolute inset-0 z-[2]`}
              data-vertical={sheet.vertical}
              initial={sheet.initial}
              animate={sheet.animate}
              transition={{ duration: 0.72, ease: turnEase }}
              onAnimationComplete={album.finishTurn}
            >
              <div className={`${styles.sheetFront} absolute inset-0`}>
                {sheet.frontIndex < 0 ? (
                  <AlbumContents pages={pages} index={album.index} turning />
                ) : (
                  <AlbumPage page={pages[sheet.frontIndex]} number={sheet.frontIndex + 1} />
                )}
              </div>
              <div className={`${styles.sheetBack} absolute inset-0`}>
                {sheet.backIndex >= 0 && <AlbumPage page={pages[sheet.backIndex]} number={sheet.backIndex + 1} side="left" />}
              </div>
            </motion.div>
          )}
        </div>

        {album.hasPreviousSpread && (
          <button type="button" aria-label="Previous page" className={`${edgeClass} left-1`} onClick={() => album.stepPage(-1)} />
        )}
        {album.hasNextSpread && (
          <button type="button" aria-label="Next page" className={`${edgeClass} right-1`} onClick={() => album.stepPage(1)} />
        )}
      </div>

      <div className="mt-3 text-center text-sm text-stone-200">
        <p className="mb-1 text-xs text-stone-300 md:hidden">Swipe up or down to turn the page</p>
        <span aria-live="polite" className="tabular-nums">{album.counter}</span>
      </div>
    </section>
  );
}

const pages = [
  {
    id: "social",
    category: "social",
    title: "Social",
    photos: [
      {
        id: "beach-cleanup",
        image: "/FotoActivity/bersihpantai.jpeg",
        aspectRatio: "1600 / 920",
        alt: "Beach cleanup volunteers posing with bags of collected litter",
        title: "Beach Cleanup",
        description: "social activty with our friends to clean up one of the beach in malaysia, we collect almost 20 trash bag",
        sideways: true,
      },
    ],
  },
  {
    id: "social-convocation",
    category: "social",
    captionBeside: true,
    photos: [
      {
        id: "convocation-2025",
        image: "/FotoActivity/PanitiaConvo2025.jpeg",
        aspectRatio: "1200 / 1600",
        alt: "People lining the walkway at the 2025 convocation",
        description: "A moment from the 2025 convocation, we are the commitee to helped the convocation run properly, and we helped to take a flag opening & closing ceremony",
        relatedPhoto: {
          image: "/FotoActivity/MeetingCommiteeConvo.jpeg",
          aspectRatio: "1200 / 1600",
          alt: "Convocation committee members meeting around a table",
        },
      },
    ],
  },
  {
    id: "social-teater-ui",
    category: "social",
    photos: [
      {
        id: "teater-ui",
        image: "/FotoActivity/Teater_UI.jpeg",
        aspectRatio: "926 / 1600",
        alt: "Group photo from Teater UI",
        title: "Teater UI",
        description: "A group photo from a Teater UI activity.",
      },
    ],
  },
  {
    id: "study-abroad",
    category: "study-abroad",
    title: "Study Abroad",
    photos: [
      {
        id: "malay-class",
        image: "/FotoActivity/KelasMalay.jpeg",
        aspectRatio: "1600 / 900",
        alt: "Students working together around tables in a Malay language class",
        title: "Malay Class",
        description: "one of the class that i took when i was in malaysia, we have to do a presentation in front of the class",
      },
    ],
  },
  {
    id: "study-abroad-convocation",
    category: "study-abroad",
    photos: [
      {
        id: "convocation-val",
        image: "/FotoActivity/CONVOCATION_VAL.jpeg",
        aspectRatio: "920 / 1600",
        alt: "Valiant wearing graduation regalia at his convocation",
        title: "My Convocation",
        description: "oh my god, i finally graduate from my bachelor ICT degree, and i am so happy to get my degree in malaysia",
      },
    ],
  },
  {
    id: "study-abroad-batik-day",
    category: "study-abroad",
    photos: [
      {
        id: "indonesian-batik-day",
        image: "/FotoActivity/IndonesiaStudentBatikday_STUDYABROAD.jpeg",
        aspectRatio: "900 / 1600",
        alt: "Indonesian students posing together for Batik Day",
        title: "Indonesian Batik Day",
        description: "Celebrating Batik Day with fellow Indonesian students while studying abroad.",
      },
    ],
  },
  {
    id: "work",
    category: "work",
    title: "Work",
    photos: [
      {
        id: "part-time-work",
        image: "/FotoActivity/partime-work.jpeg",
        aspectRatio: "1179 / 1256",
        alt: "Valiant posing with a coworker at his part-time workplace",
        title: "Part-Time Work",
        description: "be a partime staff in one of reastaurant that near my university, althougt only almost 6 month but i learn of manything.",
      },
    ],
  },
];
