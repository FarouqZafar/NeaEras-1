import RevealLine from "./RevealLine";

const lines = [
  "Because a slow website is a closed door.",
  "Because your customers decide in three seconds.",
  "Because good work deserves to be found.",
];

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] items-center justify-center overflow-hidden bg-black px-3 text-white">
      <h1 className="text-center font-display font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[length:min(13.3vw,27.5svh)]">
        <RevealLine index={0}>We build</RevealLine>
        <RevealLine index={1}>digital</RevealLine>
        <RevealLine index={2}>experiences</RevealLine>
      </h1>
      <div
        className="absolute bottom-6 left-6 right-6 h-[1.5em] overflow-hidden whitespace-nowrap text-[10px] font-bold uppercase leading-[1.5] tracking-normal md:text-xs md:tracking-wide"
        style={{ animation: "fade-in 1.2s ease-out 1.2s both" }}
      >
        <div className="ticker" style={{ animation: "ticker 12s ease-in-out infinite" }}>
          {lines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
