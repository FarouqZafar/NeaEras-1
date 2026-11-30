import { notFound } from "next/navigation";

// Any address that no other page matches lands here and shows the 404 page.
export default function CatchAll() {
  notFound();
}
