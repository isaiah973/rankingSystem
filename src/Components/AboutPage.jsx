import Footer from "./Footer";
import Navbar from "./Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f4efe4] px-6 py-16 text-[#171713] sm:px-10 lg:px-16 lg:py-24">
        <article className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2 lg:gap-16">
          <h1 className="text-[clamp(3.3rem,8vw,7.2rem)] font-black leading-[0.9] tracking-[-0.065em]">
            <span className="mb-6 block text-sm font-bold uppercase tracking-[0.32em] text-[#ad3223]">About</span>{" "}
            Echoes{" "}
            <span className="mt-2 block font-serif font-normal italic text-[#bb3726]">of Voices</span>
          </h1>
          <div className="space-y-7 text-lg leading-8 text-[#171713]/80">
            <p>
              Echoes of Voices spoken word and public speaking competition organized by Doreen Adekunle is created to celebrate the power of words, expression, and impact. It provides a platform for talented individuals to share their voices, ideas, and stories that inspire, challenge, and transform lives.
            </p>
            <p>
              The competition brings together poets, speakers, and storytellers who use their voices to address real-life issues, spark conversations, and influence positive change. It’s not just about performance, it’s about purpose, creativity, and using your voice to make a difference.
            </p>
            <p>
              Participants are judged based on their delivery, originality, stage presence, and message clarity. Through each stage of the contest, contestants grow in confidence, communication skills, and stage mastery.
            </p>
            <p className="border-l-2 border-[#e94b35] pl-6 font-serif text-2xl italic leading-9 text-[#171713]">
              At its core, Echoes of Voices is more than a competition, it’s a movement that amplifies voices and empowers expression.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
