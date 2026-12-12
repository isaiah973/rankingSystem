import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#171713] px-6 text-[#f4efe4] sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="text-xl font-black tracking-tight">
          Echoes <span className="font-serif font-normal italic text-[#ff826e]">of Voices</span>
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium" aria-label="Footer navigation">
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/#contestants" className="hover:underline">Contestants</Link>
          <Link to="/rules" className="hover:underline">Voting rules</Link>
        </nav>
        <p className="text-sm text-[#f4efe4]/70">© {new Date().getFullYear()} Echoes of Voices</p>
      </div>
    </footer>
  );
}
