/** A section row: small label on the left, content on the right. */
export default function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t hairline px-5 py-10 md:grid-cols-12 md:px-6 md:py-16">
      <div className="label md:col-span-4">{label}</div>
      <div className="md:col-span-8">{children}</div>
    </div>
  );
}
