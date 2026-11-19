export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
};

export const team: TeamMember[] = [
  {
    name: "Farouq Zafar",
    role: "Software Developer",
    bio: "Builds web apps, mobile apps, and backend systems. Works across Next.js, React Native, and Python — from marketing sites to RAG pipelines and enterprise ERPs.",
    avatar: "/team/user-farouq.jpeg",
    linkedin: "https://www.linkedin.com/in/farouqzafar/",
  },
  {
    name: "Sajjad",
    role: "Graphic Designer",
    bio: "Designs brand identities and visual systems. Translates raw ideas into type, color, and layout decisions that hold up from the logo to the last scroll.",
    avatar: "/team/user-sajjad.jpeg",
    linkedin: "https://www.linkedin.com/",
  },
];
