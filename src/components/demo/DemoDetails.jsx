import TextReveal from "@/components/layout/TextReveal";
import Image from "next/image";
import { techLogoMap } from "@/components/project/card/projectTechLogos";

const contributions = [
  "Built Flutter screens for contacts, scheduling, and settings.",
  "Worked on the chat room UI, including the in-chat AI assistant.",
  "Built the sign-in and registration UI.",
];

export default function DemoDetails() {
  return (
    <div data-scroll-reveal="2" className="mx-auto w-full min-w-0 max-w-lg break-words text-center lg:text-left">
      <h3 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
        <TextReveal text="AI Scheduling App" effect="words" />
      </h3>
      <p className="mt-5 text-lg leading-relaxed text-slate-100">
        <TextReveal text={"A mobile chat app for scheduling meetings with an AI assistant developed by Develab's AI team."} />
      </p>
      <p className="mt-3 leading-relaxed text-slate-300">
        <TextReveal text={"Each participant can connect Google Calendar or Microsoft Outlook. The assistant checks their availability and suggests meeting times that work for everyone."} />
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        <TextReveal text={"This demo shows the first version of the app. Company policy restricts public demos of the latest version."} />
      </p>

      <div className="mt-8 border-t border-white/10 pt-6">
        <h4 className="text-base font-semibold text-white">My contribution</h4>
        <p className="mt-3 leading-relaxed text-slate-300">
          <TextReveal text={"I worked as a mobile frontend developer at Develab, building the app's interface with Flutter."} />
        </p>
        <ul className="mx-auto mt-3 w-fit max-w-full list-outside list-disc space-y-2 pl-5 text-left leading-relaxed text-slate-300 marker:text-sky-300 lg:mx-0">
          {contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
      </div>

      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-sky-200 lg:justify-start">
        <TextReveal text="Flutter" effect="highlight" />
        <span aria-hidden="true">·</span>
        <span>Develab Internship</span>
      </p>
      <a
        href="https://github.com/Valiantalhakim/Schedule-chat-app-Intern"
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-sky-300/35 hover:bg-sky-300/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
      >
        View source code on GitHub
        <Image src={techLogoMap.GitHub} alt="" width={18} height={18} />
      </a>
    </div>
  );
}
