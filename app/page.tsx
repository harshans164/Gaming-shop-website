import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { SetupViewer } from "@/components/main/setup-viewer";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main id="top" className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <Skills />
        <SetupViewer />
        <Encryption />
      </div>
    </main>
  );
}
