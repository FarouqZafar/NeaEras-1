import RevealLine from "./RevealLine";

/** Giant page title with a short caption, used on the inner pages. */
export default function PageHeader({
  title,
  label,
  size = "text-[19vw] md:text-[17vw]",
  children,
}: {
  title: string;
  label: string;
  size?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="guides px-5 pt-28 md:px-6 md:pt-32">
      <h1
        className={`whitespace-nowrap text-center font-display font-extrabold uppercase leading-[0.86] tracking-[-0.04em] ${size}`}
      >
        <RevealLine>{title}</RevealLine>
      </h1>
      <p className="mt-10 max-w-[19rem] text-[17px] leading-snug md:ml-[62.5%]">
        <strong>{label}</strong> — {children}
      </p>
    </section>
  );
}
