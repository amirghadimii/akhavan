import { legalBullets, legalParagraphs } from "../data/content";
import Reveal from "./Reveal";

export default function Legal() {
  return (
    <section aria-label="Legal information" className="bg-grey-light py-8 sm:py-10 md:py-12 lg:py-14">
      <Reveal variant="blur">
        <div className="container-samsung space-y-2.5 text-[11px] leading-[1.65] text-grey-mid sm:space-y-3 sm:text-xs md:text-[13px] md:leading-[1.7]">
          {legalParagraphs.map((p) => (
            <p key={p} className="max-w-none">{p}</p>
          ))}
          <ul className="list-disc space-y-1 pl-4 sm:pl-5">
            {legalBullets.map((b) => (
              <li key={b} className="pl-1">{b}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
