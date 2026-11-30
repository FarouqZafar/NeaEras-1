import Image from "next/image";
import type { Project } from "@/data/projects";

/** A project picture, or a colour block with the name when there is no picture. */
export default function Media({
  project,
  index = 0,
  sizes,
  priority = false,
  position = "object-top",
  pictureWord = "picture",
}: {
  project: Project;
  index?: number;
  sizes: string;
  priority?: boolean;
  position?: string;
  pictureWord?: string;
}) {
  const src = project.images[index];

  if (src) {
    return (
      <Image
        src={src}
        alt={`${project.name} — ${pictureWord} ${index + 1}`}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
      />
    );
  }

  return (
    <div
      className="absolute inset-0 flex flex-col justify-between p-[6%] text-ink transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      style={{ background: project.color }}
    >
      <span className="label">{project.num}</span>
      <span className="font-display font-extrabold tracking-tightest leading-[0.9] text-[clamp(1.5rem,5vw,5rem)]">
        {project.name}
      </span>
    </div>
  );
}
