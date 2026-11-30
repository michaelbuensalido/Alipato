import SiteMotion from "@/components/SiteMotion";
import ScrollScenes from "@/components/ScrollScenes";

/** Reinitialize section motion on navigation without fading the entire page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-grow flex-col">
      <SiteMotion />
      <ScrollScenes />
      {children}
    </div>
  );
}
