import Image from "next/image";
import styles from "./DocumentationSection.module.css";

export default function AlbumPage({ page, number, side }) {
  if (!page) return <div aria-hidden="true" className={styles.page} />;

  return (
    <article className={styles.page} data-category={page.category} data-caption-beside={page.captionBeside} data-side={side}>
      {page.title && (
        <h3 className="relative text-center font-serif text-[clamp(1.6rem,4vw,2.4rem)] font-semibold text-[#573540]">
          {page.title}
        </h3>
      )}
      <div className="grid flex-1 grid-cols-2 items-center gap-[0.9rem] pt-[1.35rem] pb-3">
        {page.photos.map((photo) => (
          <figure key={photo.id} className={`${styles.clipping} m-0 w-full justify-self-center`}>
            <div className={styles.photoGroup} data-paired={Boolean(photo.relatedPhoto)}>
              {(photo.relatedPhoto ? [photo, photo.relatedPhoto] : [photo]).map((image) => (
                <div key={image.image} className={`${styles.print} relative`} style={{ "--photo-ratio": image.aspectRatio }}>
                  <span className={`${styles.photo} relative block w-full overflow-hidden`} style={{ aspectRatio: image.aspectRatio }}>
                    <span className={image.sideways ? styles.sidewaysImage : "absolute inset-0"}>
                      <Image
                        src={image.image}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 768px) 300px, 70vw"
                        className="object-contain"
                      />
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <figcaption className={styles.note}>
              {photo.title && <strong className="block font-semibold">{photo.title}</strong>}
              <span>{photo.description}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <span className={styles.pageNumber} aria-hidden="true">{number}</span>
    </article>
  );
}

export function AlbumContents({ pages, index, turning, onSelect }) {
  return (
    <aside className={`${styles.contents} flex min-w-0 flex-col justify-center px-8 py-10 lg:px-12`}>
      <nav aria-label="Album contents">
        <h3 className="mb-4 font-serif text-3xl italic text-[#65434a]">Contents</h3>
        <ol className="space-y-2">
          {pages.map((page, pageIndex) => page.title && (
            <li key={page.id}>
              <button
                type="button"
                aria-current={pageIndex === index ? "page" : undefined}
                disabled={turning}
                className="flex min-h-11 w-full items-baseline justify-between gap-2 border-b border-[#a37a6b]/30 py-2 text-left font-serif text-lg text-stone-700 hover:text-rose-900 aria-[current=page]:font-semibold aria-[current=page]:text-rose-900"
                onClick={() => onSelect(pageIndex)}
              >
                <span>{page.title}</span>
                <span className="text-sm tabular-nums">{pageIndex + 1}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
