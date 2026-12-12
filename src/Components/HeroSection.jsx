import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f4efe4] text-[#171713]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(23,23,19,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,23,19,.07)_1px,transparent_1px)] [background-size:42px_42px]" />

      <div className="relative mx-auto max-w-7xl text-center px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div>
          <p className="mb-7 flex justify-center items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ad3223]">
            <span aria-hidden="true" className="h-px w-8 bg-[#e94b35]" />
            Spoken word &amp; public speaking
          </p>
          <h1 className="text-[clamp(3.8rem,9vw,8rem)] font-black uppercase leading-[0.82] tracking-[-0.075em]">
            Echoes
            <span className="mt-2 block font-serif font-normal normal-case italic tracking-[-0.065em] text-[#bb3726]">of Voices</span>
          </h1>
          <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed text-[#171713]/75">
            A stage for poets, speakers, and storytellers to share original work and bring their words to life.
          </p>
          <div className="mt-8 flex justify-center flex-wrap items-center gap-5">
            <Link to="/#contestants" className="group inline-flex items-center gap-3 bg-[#171713] px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-[#ad3223]">
              Contestants
              <ArrowDownRight aria-hidden="true" size={19} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5" />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 border-b border-current py-2 text-sm font-bold transition-colors hover:text-[#ad3223]">
              About the event <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
