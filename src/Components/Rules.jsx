import Footer from "./Footer";
import Navbar from "./Navbar";

const rules = [
  {
    title: "Proof of Vote Submission",
    text: "Once you vote for your favorite contestant, kindly click the WhatsApp icon and forward your payment receipt to the organizers for verification. Failure to do this means your votes will not be recorded.",
  },
  {
    title: "Support Your Favorite Contestant",
    text: "Your votes go a long way in supporting your favorite contestant. The contestant with the highest number of verified votes stands a strong chance of winning and receives 100% recognition.",
  },
  {
    title: "Voting Duration",
    text: "Voting starts by 6am date and ends by 9pm everyday till the voting stage comes to an end. Votes sent after the closing date will not be counted.",
  },
  {
    title: "Multiple Voting",
    text: "You can vote as many times as you wish to increase your favorite contestant’s chances. Each vote must be verified through WhatsApp as stated in Rule 1.",
  },
  {
    title: "No Refund Policy",
    text: "All votes are final and non-refundable once payment is made and verified.",
  },
  {
    title: "Fair Play",
    text: "Any attempt to manipulate or falsify votes will lead to automatic disqualification of the contestant involved.",
  },
];

export default function RulesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f4efe4] px-6 py-16 text-[#171713] sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-12 text-[clamp(3rem,8vw,7rem)] font-black leading-[0.95] tracking-[-0.065em]">
            <span className="mb-6 block text-sm font-bold tracking-[0.25em] text-[#ad3223]">ECHOES OF VOICES –</span>{" "}
            VOTING <span className="font-serif font-normal italic text-[#bb3726]">RULES</span>
          </h1>
          <ol className="list-decimal border-b border-[#171713]/20">
            {rules.map(({ title, text }) => (
              <li key={title} className="list-inside border-t border-[#171713]/20 py-8 text-xl font-bold marker:text-[#ad3223]">
                <h2 className="inline">{title}</h2>
                <p className="mt-3 max-w-3xl text-lg font-normal leading-8 text-[#171713]/80">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
    </>
  );
}
