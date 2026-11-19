import RevealLine from "./RevealLine";

export default function HeroHeadline() {
  return (
    <h1 className="font-display font-semibold tracking-tightest leading-[0.88] text-[18vw] md:text-[14vw] lg:text-[12vw]">
      <RevealLine index={0}>WE BUILD</RevealLine>
      <RevealLine index={1} className="text-gold">DIGITAL</RevealLine>
      <RevealLine index={2}>
        EXPERIENCES<span className="text-gold">.</span>
      </RevealLine>
    </h1>
  );
}
