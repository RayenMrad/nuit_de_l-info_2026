// Interface par-dessus la scène : écran d'accueil, réticule, aide, bouton casque VR.
import { createXRStore } from "@react-three/xr";
import { useEffect, useState } from "react";
import { museum, useMuseum } from "../store";
import { Fade, HallDoors, ItemDetail, RoomPanel } from "./RoomUI";
import { entry, openManual } from "./Landing";

export const xrStore = createXRStore({ emulate: false });
const coarse =
  typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;

export function Hud() {
  const { started, setStarted, aim, floorIdx, roomYear, moving, warpTo } =
    useMuseum();
  const [locked, setLocked] = useState(false);
  const [vr, setVr] = useState(false);
  useEffect(() => {
    const f = () => setLocked(!!document.pointerLockElement);
    document.addEventListener("pointerlockchange", f);
    (navigator as any).xr
      ?.isSessionSupported?.("immersive-vr")
      .then(setVr)
      .catch(() => setVr(false));
    return () => document.removeEventListener("pointerlockchange", f);
  }, []);
  const enter = () => {
    if (!started && entry.year) {
      warpTo(entry.year);
      entry.year = null;
    }
    setStarted(true);
    if (!coarse)
      try {
        (
          document.querySelector("canvas")?.requestPointerLock() as any
        )?.catch?.(() => {});
      } catch {
        /* ignoré */
      }
  };
  const f = museum.floors[floorIdx];
  return (
    <div className="absolute inset-0 pointer-events-none select-none">
      <div
        className="absolute top-2 left-3 glass px-3 py-1.5 text-sm"
        aria-live="polite"
      >
        <b>{moving ? "Ascenseur en mouvement…" : f.label}</b>
        {roomYear && !moving && (
          <span className="ml-2 text-brass-700">· Chambre {roomYear}</span>
        )}
      </div>

      <RoomPanel />
      <HallDoors />
      <ItemDetail />
      <Fade />
      {started && (
        <>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-white/90 shadow" />
          {aim && (
            <div className="absolute left-1/2 top-1/2 mt-4 -translate-x-1/2 glass px-3 py-1 text-sm whitespace-nowrap">
              {aim}
            </div>
          )}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 glass px-3 py-1 text-xs opacity-90 text-center">
            {coarse
              ? "Pouce gauche : marcher · Pouce droit : regarder · Toucher : interagir"
              : "ZQSD / WASD : marcher · Souris : regarder · E ou clic : interagir (porte, vitrine) · X : sortir · B / N : année · 1-4 : vitrines · F : écouter · Échap : libérer la souris pour cliquer les panneaux"}
          </div>
        </>
      )}
      {!started && (
        <div className="absolute inset-0 grid place-items-center bg-black/55 pointer-events-auto z-20">
          <div className="glass p-6 max-w-lg text-center">
            <p className="text-xs uppercase tracking-widest opacity-70">
              Hall d’accueil · 2046
            </p>
            <h2 className="text-2xl font-semibold mb-2">
              {entry.year ? `Direction : ${entry.year}` : "Bienvenue au musée"}
            </h2>
            <p className="text-sm mb-3">
              {entry.year
                ? `Vous allez être transporté directement dans la chambre ${entry.year}. Ses quatre vitrines vous attendent.`
                : "Vous arrivez dans le hall principal. Devant vous, deux panneaux racontent l’histoire du voyageur et rappellent les commandes. Derrière vous, l’ascenseur du temps mène aux étages des années 2006 à 2045."}
            </p>
            <p className="text-xs mb-4 opacity-80">
              {coarse
                ? "Pouce gauche : marcher · pouce droit : regarder · toucher : utiliser"
                : "ZQSD : marcher · souris : regarder · E ou clic : utiliser · Échap : libérer la souris"}
            </p>
            <div className="flex gap-2 justify-center">
              <button
                className="px-5 py-2 rounded bg-brass-500 text-white font-semibold"
                onClick={enter}
              >
                Commencer la visite
              </button>
              <button className="px-4 py-2 rounded border" onClick={openManual}>
                Mode d’emploi
              </button>
            </div>
          </div>
        </div>
      )}
      {started && !locked && !coarse && (
        <div
          className="absolute inset-0 grid place-items-center bg-black/30 pointer-events-auto cursor-pointer z-10"
          onClick={enter}
        >
          <div className="glass px-4 py-2 text-sm">
            Cliquez pour reprendre la visite
          </div>
        </div>
      )}
    </div>
  );
}
