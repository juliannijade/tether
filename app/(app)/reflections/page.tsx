import ReflectionCarousel from "@/components/ReflectionCarousel";
import { BellIcon, SearchIcon } from "@/components/Icons";

export default function Reflections() {
  return (
    <main className="reflections">
      <div className="topbar">
        <button className="icon-btn" aria-label="Search"><SearchIcon /></button>
        <button className="icon-btn" aria-label="Notifications"><BellIcon /></button>
      </div>
      <h1 className="title">Reflections</h1>
      <p className="subtitle">Take a look on today&apos;s mindspace</p>
      <ReflectionCarousel />
    </main>
  );
}
