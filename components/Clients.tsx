import Image from "next/image";

const clients = [
  { name: "Blackstone", logo: "/logos/blackstone.png" },
  { name: "Pullokiska", logo: "/logos/pullokiska.png" },
  { name: "Aerospace", logo: "/logos/aerospace.png" },
  { name: "Ansari", logo: "/logos/ansari.png" },
  { name: "Wecontrol", logo: "/logos/wecontrol.png" },
  { name: "Zenith", logo: "/logos/zenith.png" },
];

export default function Clients() {
  const copies = [0, 1, 2, 3];

  return (
    <section className="border-y hairline py-14 md:py-20 overflow-hidden">
      <div className="flex marquee-track w-max">
        {copies.map((copy) => (
          <div key={copy} className="flex shrink-0">
            {clients.map((c) => (
              <div
                key={`${copy}-${c.name}`}
                className="shrink-0 px-12 md:px-20 flex items-center justify-center"
              >
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={220}
                  height={90}
                  className="h-20 md:h-28 w-auto object-contain brightness-0 invert opacity-60"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
