import Reveal from "./Reveal";

const LETTER_DELAY = 0.045;
const FLIP_DURATION = 0.55;

export default function SectionHeader({ title }: { title: string }) {
  const letters = Array.from(title);
  const barDelay = letters.length * LETTER_DELAY + FLIP_DURATION;

  return (
    <Reveal>
      <h2
        aria-label={title}
        className="text-2xl font-bold tracking-normal text-zinc-50 sm:text-3xl"
      >
        <span aria-hidden="true" className="letter-flip">
          {letters.map((char, i) => (
            <span
              key={`${char}-${i}`}
              style={{ animationDelay: `${i * LETTER_DELAY}s` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      </h2>
      <div
        aria-hidden="true"
        className="title-bar mt-3 h-1 w-12 rounded-full bg-blue-500"
        style={{ animationDelay: `${barDelay}s` }}
      />
    </Reveal>
  );
}
