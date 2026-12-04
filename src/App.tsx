import { lazy, Suspense, useEffect, useState } from "react";
import { useMuseum } from "./store";
import { Guide, SecretRoom, SimpleList } from "./components/UI";
import { Landing, ManualModal, entry } from "./components/Landing";
const Museum3D = lazy(() => import("./components/Museum3D")); // code splitting : Three.js chargé à la demande

export default function App() {
  const {
    simple,
    setSimple,
    dark,
    setDark,
    contrast,
    setContrast,
    live,
    setStarted,
  } = useMuseum();
  const [view, setView] = useState<"site" | "museum">("site");
  const [guide, setGuide] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    const f = () => {
      document.exitPointerLock?.();
      setManual(true);
    };
    window.addEventListener("open-manual", f);
    return () => window.removeEventListener("open-manual", f);
  }, []);
  const enter = (year?: number) => {
    entry.year = year ?? null;
    setSimple(false);
    setView("museum");
  };
  const home = () => {
    document.exitPointerLock?.();
    setStarted(false);
    setGuide(false);
    setView("site");
  };
  const Btn = ({ on, children }: { on: () => void; children: string }) => (
    <button onClick={on} className="px-2 py-1 rounded glass text-xs">
      {children}
    </button>
  );
  return (
    <div
      className={`h-full flex flex-col ${dark ? "dark-mode" : ""} ${contrast ? "contrast" : ""}`}
    >
      {view === "museum" && (
        <header className="flex items-center gap-2 px-4 py-2 z-10">
          <button onClick={home} className="font-bold">
            Mémoires <span className="text-brass-500">2046</span>
          </button>
          <div className="ml-auto flex gap-1">
            <Btn on={home}>Accueil</Btn>
            <Btn
              on={() => {
                document.exitPointerLock?.();
                setManual(true);
              }}
            >
              Mode d’emploi
            </Btn>
            <Btn on={() => setSimple(!simple)}>
              {simple ? "Visite 3D" : "Liste"}
            </Btn>
            <Btn on={() => setDark(!dark)}>Sombre</Btn>
            <Btn on={() => setContrast(!contrast)}>Contraste</Btn>
          </div>
        </header>
      )}
      <div className="sr-only" aria-live="polite">
        {live}
      </div>
      {view === "site" ? (
        <Landing
          onEnter={enter}
          onList={() => {
            setSimple(true);
            setView("museum");
          }}
        />
      ) : simple ? (
        <SimpleList />
      ) : (
        <div className="relative flex-1 min-h-0">
          <Suspense fallback={<p className="p-8">Chargement du musée…</p>}>
            <Museum3D />
          </Suspense>
          {guide && (
            <div className="absolute bottom-12 left-3 z-20">
              <Guide />
            </div>
          )}
        </div>
      )}
      {manual && <ManualModal onClose={() => setManual(false)} />}
      <SecretRoom />
    </div>
  );
}
