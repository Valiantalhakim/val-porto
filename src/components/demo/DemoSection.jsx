import Image from "next/image";
import { techLogoMap } from "@/components/project/card/projectTechLogos";
import "devices.css/dist/devices.min.css";
import styles from "./DemoSection.module.css";

export default function DemoSection() {
  const demoUrl = process.env.MOBILE_DEMO_URL?.trim() || "https://schedule-chat-app-intern.vercel.app/";

  return (
    <section id="demo" aria-labelledby="demo-heading" className="px-6 py-24 text-center text-white sm:px-8 lg:px-10 lg:py-32">
      <h2 id="demo-heading" data-scroll-reveal="0" className="mb-10 text-3xl font-semibold sm:text-4xl">
        Demo One of My Projects
      </h2>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div data-scroll-reveal="1" className="min-w-0">
          <p id="demo-input-note" className="mx-auto mb-5 max-w-sm px-2 text-sm leading-relaxed text-yellow-300">
            <strong className="font-semibold text-red-400">How to try the demo</strong>
            <span className="mt-1 block">
              This demo use dummy data. Use made-up names, email addresses,
              and other details when filling out forms.
            </span>
          </p>
          <div className={`${styles.phone} device device-iphone-x`}>
            <div className="device-frame">
              <div className="device-screen overflow-hidden">
                <iframe
                  className={`${styles.demoFrame} block border-0 bg-white`}
                  src={demoUrl}
                  title="Mobile project demo"
                  aria-describedby="demo-input-note"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="device-stripe pointer-events-none" aria-hidden="true" />
            <div className="device-header pointer-events-none" aria-hidden="true" />
            <div className="device-sensors pointer-events-none" aria-hidden="true" />
            <div className="device-btns pointer-events-none" aria-hidden="true" />
            <div className="device-power pointer-events-none" aria-hidden="true" />
          </div>
        </div>

        <div data-scroll-reveal="2" className="mx-auto w-full min-w-0 max-w-lg break-words text-left">
          <h3 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            AI Scheduling App
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-slate-100">
            A mobile chat app for scheduling meetings with an AI assistant developed by Develab&apos;s AI team.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            Each participant can connect Google Calendar or Microsoft Outlook. The assistant checks
            their availability and suggests meeting times that work for everyone.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            This demo shows the first version of the app. Company policy restricts public demos of the latest version.
          </p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h4 className="text-base font-semibold text-white">My contribution</h4>
            <p className="mt-3 leading-relaxed text-slate-300">
              I worked as a mobile frontend developer at Develab, building the app&apos;s interface with Flutter.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-300 marker:text-sky-300">
              <li>Built Flutter screens for contacts, scheduling, and settings.</li>
              <li>Worked on the chat room UI, including the in-chat AI assistant.</li>
              <li>Built the sign-in and registration UI.</li>
            </ul>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-sky-200">
            <span>Flutter</span>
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
      </div>
    </section>
  );
}
