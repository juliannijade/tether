import { notFound } from "next/navigation";

const pages: Record<string, string> = {
  saved: "Saved",
  explore: "Explore",
  profile: "Profile",
};

export default async function Placeholder({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = pages[slug];
  if (!title) notFound();
  return (
    <main className="reflections">
      <h1 className="title">{title}</h1>
      <p className="subtitle">Coming soon</p>
    </main>
  );
}
