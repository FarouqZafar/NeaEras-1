export default function Statement() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(60% 80% at 15% 30%, #FFC2B0 0%, transparent 70%), radial-gradient(50% 70% at 85% 70%, #FFD9CC 0%, transparent 70%), #F6E7D3",
      }}
    >
      <div className="mx-auto flex min-h-[80svh] max-w-4xl flex-col items-center justify-center px-6 py-32 text-center">
        <p className="font-serif text-3xl leading-[1.15] tracking-tight md:text-[46px]">
          So what makes a digital experience good?
          <br />
          And how do we build one?
        </p>
        <p className="mt-16 text-lg md:mt-24 md:text-2xl">
          Here is some of the work that answers it:
        </p>
        <span aria-hidden className="nudge mt-6 text-5xl font-extralight md:text-6xl">
          ↓
        </span>
      </div>
    </section>
  );
}
