import { MicVocal, Search } from "lucide-react";
import { useState } from "react";
import Contestants from "../Data/Contestants";
import BackToTopButton from "./BackToTopButton";

export default function RankedContestants() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredContestants = Contestants.filter(
    (contestant) =>
      contestant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contestant.contestantId.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (Contestants.length === 0) {
    return (
      <section id="contestants" aria-labelledby="contestants-title" className="scroll-mt-6 border-t border-[#171713]/15 bg-[#eae0d0] px-6 py-12 text-[#171713] sm:px-10 sm:py-16 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 border border-[#171713]/20 bg-[#f4efe4] p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-10">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#171713] text-[#ff826e]">
            <MicVocal aria-hidden="true" size={28} />
          </span>
          <div>
            <h2 id="contestants-title" className="text-3xl font-black tracking-tight sm:text-5xl">
              Contestants <span className="font-serif font-normal italic text-[#ad3223]">coming soon.</span>
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-[#171713]/75">
              The Echoes of Voices lineup will be announced here. Voting is currently closed.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contestants" className="bg-[#f4efe4] px-6 py-20 text-[#171713] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 border-b border-[#171713]/20 pb-9 md:grid-cols-[1fr_360px] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#e94b35]">Echoes of Voices</p>
            <h2 className="mt-4 text-4xl font-black uppercase tracking-[-0.055em] sm:text-6xl">
              All <span className="font-serif font-normal italic text-[#e94b35]">contestants</span>
            </h2>
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-[#171713]/20 bg-white px-4 py-3 shadow-sm transition focus-within:border-[#e94b35] focus-within:ring-2 focus-within:ring-[#e94b35]/10">
            <Search size={19} className="shrink-0 text-[#e94b35]" />
            <span className="sr-only">Search contestants</span>
            <input
              type="search"
              placeholder="Search by name or code"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full bg-transparent text-sm text-[#171713] outline-none placeholder:text-[#171713]/40"
            />
          </label>
        </header>

        <div className="grid grid-cols-2 items-stretch gap-3 pt-8 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filteredContestants.map((contestant) => (
            <article key={contestant.profileImage} className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#171713]/10 bg-white text-[#171713] shadow-[0_8px_28px_rgba(23,23,19,.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_38px_rgba(23,23,19,.14)] sm:rounded-2xl">
              <div className="relative h-44 overflow-hidden bg-[#ded8cc] p-1.5 sm:h-64 sm:p-2.5">
                <img src={contestant.profileImage} alt={contestant.name} className="h-full w-full rounded-xl object-contain transition duration-700 group-hover:scale-[1.015]" />
                <div className="pointer-events-none absolute inset-1.5 rounded-xl bg-gradient-to-t from-[#171713]/45 via-transparent to-transparent sm:inset-2.5" />
                <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-1.5 text-[8px] font-black uppercase tracking-[0.1em] text-[#171713] shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-2 sm:text-[9px] sm:tracking-[0.16em]">
                  Code: {contestant.contestantId}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-3 sm:p-5">
                <h3 className="line-clamp-2 h-10 text-sm font-black leading-tight tracking-[-0.025em] sm:h-12 sm:text-lg">{contestant.name}</h3>
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#171713]/20 pt-3 sm:pt-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#171713]/45">Verified votes</p>
                    <p className="mt-1 text-2xl font-black leading-none tracking-[-0.06em] sm:text-3xl">{contestant.votes.toLocaleString()}</p>
                  </div>
                  <span className="text-right text-xs font-semibold text-[#171713]/65">Voting closed</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredContestants.length === 0 && (
          <div className="rounded-2xl border border-[#171713]/15 bg-white/50 py-20 text-center">
            <p className="font-serif text-2xl italic text-[#171713]/55">No contestants found.</p>
          </div>
        )}
      </div>
      <BackToTopButton />
    </section>
  );
}
