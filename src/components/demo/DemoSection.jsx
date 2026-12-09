import DemoDetails from "./DemoDetails";
import DemoPhone from "./DemoPhone";

const demoInputNoteId = "demo-input-note";

export default function DemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-heading" className="px-6 text-center text-white sm:px-8 lg:px-10">
      <h2 id="demo-heading" data-scroll-reveal="0" className="mb-10 text-3xl font-semibold sm:text-4xl">
        Lets Try One of My Project 
      </h2>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div data-scroll-reveal="1" className="min-w-0">
          <p id={demoInputNoteId} className="mx-auto mb-5 max-w-sm px-2 text-sm leading-relaxed text-yellow-300">
            <strong className="font-semibold text-red-400">How to try the demo</strong>
            <span className="mt-1 block">
              This demo use dummy data. Use made-up names, email addresses,
              and other details when filling out forms.
            </span>
          </p>
          <DemoPhone descriptionId={demoInputNoteId} />
        </div>

        <DemoDetails />
      </div>
    </section>
  );
}
