import Image from "next/image";

export default function ScreenshotFrame({ screenshot, project, priority }) {
  return (
    <div className="relative overflow-visible">
      <Image
        src={screenshot.src}
        alt={`${project.title} - ${screenshot.title}`}
        width={screenshot.width ?? 1280}
        height={screenshot.height ?? 800}
        priority={priority}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 44vw, 86vw"
        className="h-auto w-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.36)]"
      />
    </div>
  );
}
