// Page d'accueil (site web) et mode d'emploi pour le jury.
import type { ReactNode } from "react";
import { museum } from "../store";
import { CAT, type Category } from "../types";
import { themeOf } from "../themes";

// Année demandée depuis la page d'accueil : le musée s'y téléporte au démarrage de la visite.
export const entry: { year: number | null } = { year: null };
export const openManual = () => window.dispatchEvent(new Event("open-manual"));

const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd className="inline-block min-w-[1.6rem] text-center px-1.5 py-0.5 rounded border border-black/25 bg-white text-xs font-semibold shadow-sm">
    {children}
  </kbd>
);
const Step = ({
  n,
  t,
  children,
}: {
  n: number | string;
  t: string;
  children: ReactNode;
}) => (
  <section className="flex gap-3 mt-5">
    <div
      className="shrink-0 w-9 h-9 rounded-full grid place-items-center text-white font-bold"
      style={{ background: "#8a6a3b" }}
    >
      {n}
    </div>
    <div className="min-w-0">
      <h3 className="font-semibold text-lg leading-tight">{t}</h3>
      <div className="text-sm leading-relaxed mt-1 space-y-1.5">{children}</div>
    </div>
  </section>
);

const KEYS: [ReactNode, string][] = [
  [
    <>
      <Kbd>Z</Kbd> <Kbd>Q</Kbd> <Kbd>S</Kbd> <Kbd>D</Kbd> ou les flèches
    </>,
    "Avancer, aller à gauche, reculer, aller à droite (WASD fonctionne aussi)",
  ],
  [<>Souris</>, "Tourner la tête et regarder autour de soi"],
  [
    <>
      <Kbd>E</Kbd> ou clic gauche
    </>,
    "Utiliser ce qui est au centre de l’écran : bouton d’ascenseur, porte, vitrine",
  ],
  [
    <>
      <Kbd>1</Kbd> <Kbd>2</Kbd> <Kbd>3</Kbd> <Kbd>4</Kbd>
    </>,
    "Ouvrir directement la vitrine 1, 2, 3 ou 4 de la chambre",
  ],
  [
    <>
      <Kbd>F</Kbd>
    </>,
    "Écouter la fiche ouverte (lecture à voix haute)",
  ],
  [
    <>
      <Kbd>B</Kbd> / <Kbd>N</Kbd>
    </>,
    "Aller à l’année précédente / suivante",
  ],
  [
    <>
      <Kbd>X</Kbd>
    </>,
    "Sortir de la chambre et revenir au hall de l’étage",
  ],
  [
    <>
      <Kbd>Échap</Kbd>
    </>,
    "Libérer la souris pour cliquer sur les panneaux et boutons à l’écran",
  ],
];

export function JuryGuide() {
  return (
    <div className="text-[#26231f]">
      <h2 className="text-2xl font-semibold">Mode d’emploi pour le jury</h2>
      <p className="text-sm mt-1 opacity-80">
        Durée conseillée : 10 à 15 minutes. Aucune installation : tout
        fonctionne dans le navigateur.
      </p>

      <Step n="0" t="Avant de commencer">
        <p>
          Utilisez de préférence un <b>ordinateur</b> avec{" "}
          <b>clavier et souris</b>, dans un navigateur récent (Chrome, Edge ou
          Firefox). Activez le son si vous voulez écouter les fiches.
        </p>
        <p>
          Sur tablette ou téléphone : le pouce gauche fait marcher, le pouce
          droit fait regarder, un toucher utilise l’objet visé.
        </p>
      </Step>
      <Step n={1} t="La page d’accueil">
        <p>
          Vous êtes ici. Elle présente le projet. Cliquez sur{" "}
          <b>« Entrer dans le musée »</b>, ou choisissez directement une année
          dans la section <b>« Les étages »</b> pour y être transporté.
        </p>
      </Step>
      <Step n={2} t="Le hall d’accueil (2046)">
        <p>
          La visite commence dans le <b>hall principal</b>. Devant vous, deux
          grands panneaux racontent l’histoire du voyageur de 2046 et rappellent
          les commandes. Derrière vous se trouve la colonne de l’
          <b>ascenseur du temps</b>.
        </p>
        <p>
          Cliquez une fois sur l’image 3D : la souris sert alors à regarder. Un
          petit rond au centre de l’écran indique ce que vous visez.
        </p>
      </Step>
      <Step n={3} t="Se déplacer">
        <table className="w-full text-sm mt-1 border-collapse">
          <tbody>
            {KEYS.map(([k, v], i) => (
              <tr key={i} className="border-b border-black/10">
                <td className="py-1.5 pr-3 whitespace-nowrap align-top">{k}</td>
                <td className="py-1.5">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Step>
      <Step n={4} t="Prendre l’ascenseur du temps">
        <p>
          Retournez-vous et entrez dans la cabine. Visez un bouton du panneau
          (par exemple <b>2006–2010</b>) et appuyez sur <Kbd>E</Kbd>. Les portes
          se ferment, la cabine descend, puis s’ouvrent sur le hall de l’étage
          choisi.
        </p>
        <p>
          Le musée compte <b>9 étages</b> : le hall 2046 en haut, puis une
          tranche de cinq ans par étage, de 2041–2045 jusqu’à 2006–2010 tout en
          bas.
        </p>
      </Step>
      <Step n={5} t="Entrer dans une chambre">
        <p>
          Chaque étage contient <b>5 chambres</b>, une par année. Leurs portes
          sont autour du hall, avec l’année écrite au-dessus. Marchez vers une
          porte pour entrer.
        </p>
        <p>
          Plus simple : appuyez sur <Kbd>Échap</Kbd> et cliquez sur l’une des{" "}
          <b>cartes d’année</b> affichées en haut de l’écran.
        </p>
      </Step>
      <Step n={6} t="Découvrir les 4 vitrines">
        <p>
          Chaque chambre a exactement quatre vitrines, toujours dans le même
          ordre et reconnaissables à leur forme et à leur lumière :
        </p>
        <ul className="space-y-1">
          {(Object.keys(CAT) as Category[]).map((k, i) => (
            <li key={k} className="flex gap-2 items-start">
              <span
                className="shrink-0 w-6 h-6 rounded grid place-items-center text-xs text-white"
                style={{ background: CAT[k].color }}
              >
                {i + 1}
              </span>
              <span>
                <b>
                  {CAT[k].icon} {CAT[k].label}
                </b>{" "}
                — {CAT[k].def}.{" "}
                {
                  [
                    "Socle en laiton, cage de verre carrée, lumière ambrée.",
                    "Colonne blanche, cloche de verre, lumière bleue.",
                    "Socle en gradins lumineux, vitrine hexagonale, lumière verte.",
                    "Bloc de roche, rose des vents, lumière orangée.",
                  ][i]
                }
              </span>
            </li>
          ))}
        </ul>
        <p>
          Visez une vitrine : elle s’éclaire et son objet s’élève. Appuyez sur{" "}
          <Kbd>E</Kbd> (ou cliquez, ou touche <Kbd>1</Kbd>–<Kbd>4</Kbd>) : la
          cloche se soulève et la <b>fiche détaillée</b> s’ouvre à droite.
        </p>
      </Step>
      <Step n={7} t="Lire une fiche">
        <p>
          La fiche montre l’objet en 3D, la date précise, la description
          historique, le contexte scientifique, l’importance pour l’humanité,
          les personnes impliquées, des anecdotes et la <b>source</b> (lien
          cliquable).
        </p>
        <p>
          Boutons en bas : <b>🔊 Écouter</b>, <b>← →</b> pour passer à la
          vitrine voisine, <b>Fermer</b>. Pour cliquer dans la fiche, appuyez
          d’abord sur <Kbd>Échap</Kbd>.
        </p>
      </Step>
      <Step n={8} t="Faits réels et projections">
        <p>
          <b>2006 à 2026</b> : événements réels, datés et sourcés (NASA, ESA,
          CERN, OMS, publications scientifiques).
        </p>
        <p>
          <b>2027 à 2045</b> : un futur imaginé. Un bandeau jaune{" "}
          <span className="font-bold px-1" style={{ background: "#f2c200" }}>
            PROJECTION DU FUTUR — SCÉNARIO PROSPECTIF, NON CONFIRMÉ
          </span>{" "}
          apparaît partout. Chaque fiche explique pourquoi c’est envisageable,
          les technologies actuelles, les difficultés et une{" "}
          <b>faisabilité notée de 1 à 5</b>.
        </p>
        <p>
          <b>2046</b> : le hall du récit, une fiction assumée.
        </p>
      </Step>
      <Step n={9} t="Changer d’année">
        <p>
          Dans une chambre, utilisez <Kbd>B</Kbd> / <Kbd>N</Kbd> ou les boutons{" "}
          <b>← année</b> et <b>année →</b> du panneau de gauche. Le bouton{" "}
          <b>Sortir</b> (ou <Kbd>X</Kbd>) ramène au hall de l’étage.
        </p>
      </Step>
      <Step n={10} t="Les souvenirs qui s’effacent">
        <p>
          Le voyageur perd la mémoire : toutes les 20 secondes, une année pâlit
          puis peut s’effacer (sa porte affiche <b>▒▒▒▒</b>). Visiter une
          chambre restaure aussi les années voisines, et cliquer sur une année
          effacée permet de s’en souvenir.
        </p>
      </Step>
      <Step n={11} t="Autres options (en haut à droite)">
        <p>
          <b>Liste</b> : tout le contenu sans 3D, lisible au clavier et au
          lecteur d’écran. <b>Sombre</b> et <b>Contraste</b> : confort de
          lecture. <b>Assistant</b> : posez une question au voyageur (« boson »,
          « iPhone »…). <b>Accueil</b> : revenir à cette page.
        </p>
      </Step>
      <Step n="★" t="Parcours conseillé (10 minutes)">
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>
            <b>2007</b> — l’iPhone (invention).
          </li>
          <li>
            <b>2012</b> — le boson de Higgs (découverte).
          </li>
          <li>
            <b>2019</b> — la première image d’un trou noir.
          </li>
          <li>
            <b>2026</b> — Artemis II autour de la Lune (aventure humaine).
          </li>
          <li>
            <b>2033</b> — une chambre du futur, pour voir les projections et
            leur faisabilité.
          </li>
        </ol>
        <p>
          Chaque année est accessible en un clic depuis la section « Les étages
          » de la page d’accueil.
        </p>
      </Step>
      <Step n="?" t="En cas de problème">
        <ul className="list-disc pl-5 space-y-0.5">
          <li>
            <b>La souris tourne la vue au lieu de cliquer</b> : appuyez sur{" "}
            <Kbd>Échap</Kbd>.
          </li>
          <li>
            <b>« Cliquez pour reprendre la visite »</b> : cliquez sur l’image
            pour reprendre le contrôle.
          </li>
          <li>
            <b>Vous êtes perdu</b> : <Kbd>X</Kbd> pour sortir de la chambre, ou
            bouton <b>Accueil</b>, puis choisissez une année.
          </li>
          <li>
            <b>Écran noir ou lenteurs</b> : rechargez la page, essayez Chrome,
            ou utilisez la version <b>Liste</b>.
          </li>
        </ul>
      </Step>
    </div>
  );
}

export function ManualModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-40 bg-black/60 grid place-items-center p-3"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mode d’emploi"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f6f2ea] rounded-2xl shadow-2xl w-[min(46rem,96vw)] max-h-[90vh] flex flex-col"
      >
        <div className="overflow-y-auto p-6">
          <JuryGuide />
        </div>
        <div className="border-t border-black/10 p-3 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded text-white"
            style={{ background: "#5e4524" }}
          >
            Fermer le mode d’emploi
          </button>
        </div>
      </div>
    </div>
  );
}

export function Landing({
  onEnter,
  onList,
}: {
  onEnter: (year?: number) => void;
  onList: () => void;
}) {
  const real =
    museum.floors.flatMap((f) => f.rooms).filter((r) => r.year <= 2026).length *
    4;
  const fut =
    museum.floors.flatMap((f) => f.rooms).filter((r) => r.future).length * 4;
  const Stat = ({ v, l }: { v: number | string; l: string }) => (
    <div className="text-center">
      <div className="text-3xl font-semibold" style={{ color: "#8a6a3b" }}>
        {v}
      </div>
      <div className="text-xs uppercase tracking-wider opacity-70">{l}</div>
    </div>
  );
  return (
    <main className="h-full overflow-y-auto bg-[#f6f2ea] text-[#26231f]">
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(circle at 75% 20%, #8a6a3b 0, #2a2118 45%, #0f0d0b 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "repeating-radial-gradient(circle at 75% 20%, transparent 0 38px, rgba(255,255,255,.25) 39px 40px)",
          }}
          aria-hidden
        />
        <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24">
          <p className="uppercase tracking-[0.3em] text-xs text-[#e8d3a8]">
            Musée virtuel du temps
          </p>
          <h1 className="text-5xl md:text-7xl font-semibold mt-2">
            Mémoires <span className="text-[#e3b768]">2046</span>
          </h1>
          <p className="text-lg md:text-xl mt-4 max-w-2xl text-white/90">
            Quarante ans d’inventions, de découvertes, d’innovations et
            d’aventures humaines, de 2006 à 2045 — à visiter à pied, d’un étage
            à l’autre, dans un musée en 3D.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <button
              onClick={() => onEnter()}
              className="px-6 py-3 rounded-xl font-semibold text-[#1a1814] shadow-lg hover:brightness-110"
              style={{ background: "#e3b768" }}
            >
              Entrer dans le musée →
            </button>
            <a
              href="#guide"
              className="px-6 py-3 rounded-xl font-semibold border border-white/40 hover:bg-white/10"
            >
              Lire le mode d’emploi
            </a>
            <button
              onClick={onList}
              className="px-6 py-3 rounded-xl border border-white/20 text-white/80 hover:bg-white/10"
            >
              Version liste (sans 3D)
            </button>
          </div>
        </div>
      </section>

      <nav className="sticky top-0 z-10 bg-[#f6f2ea]/95 backdrop-blur border-b border-black/10">
        <div className="max-w-5xl mx-auto px-6 py-2 flex gap-4 text-sm overflow-x-auto">
          {[
            ["histoire", "L’histoire"],
            ["musee", "Le musée"],
            ["vitrines", "Les vitrines"],
            ["etages", "Les étages"],
            ["guide", "Mode d’emploi"],
          ].map(([id, t]) => (
            <a
              key={id}
              href={`#${id}`}
              className="whitespace-nowrap hover:underline"
            >
              {t}
            </a>
          ))}
          <button
            onClick={() => onEnter()}
            className="ml-auto whitespace-nowrap font-semibold"
            style={{ color: "#8a6a3b" }}
          >
            Entrer →
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6">
        <section
          id="histoire"
          className="py-12 grid md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <h2 className="text-3xl font-semibold">L’histoire</h2>
            <p className="mt-3 leading-relaxed">
              Nous sommes en <b>2046</b>. Un voyageur du temps se réveille dans
              le hall d’un musée étrange : il a perdu la mémoire. Les seuls
              souvenirs qui lui restent sont rangés dans des chambres, une par
              année.
            </p>
            <p className="mt-3 leading-relaxed">
              Votre mission : l’aider à reconstruire l’histoire en visitant les
              chambres. Mais attention, sa mémoire continue de s’effacer —
              certaines années pâlissent, d’autres disparaissent si personne ne
              vient les revoir.
            </p>
          </div>
          <div
            className="rounded-2xl p-6 text-white shadow-xl"
            style={{ background: "linear-gradient(135deg,#2a2118,#5e4524)" }}
          >
            <p className="text-sm text-[#e8d3a8] uppercase tracking-wider">
              Le parcours
            </p>
            <ol className="mt-3 space-y-2 text-sm">
              <li>
                1. Vous arrivez dans le <b>hall d’accueil</b> de 2046.
              </li>
              <li>
                2. L’<b>ascenseur du temps</b> descend vers les années passées
                et futures.
              </li>
              <li>
                3. Chaque étage ouvre sur <b>cinq chambres</b>, une par année.
              </li>
              <li>
                4. Chaque chambre expose <b>quatre vitrines</b> à ouvrir.
              </li>
            </ol>
          </div>
        </section>

        <section id="musee" className="py-10 border-t border-black/10">
          <h2 className="text-3xl font-semibold">Le musée en chiffres</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
            <Stat v={9} l="étages" />
            <Stat v={41} l="chambres" />
            <Stat v={164} l="vitrines" />
            <Stat v={real} l="faits sourcés" />
            <Stat v={fut} l="projections" />
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="rounded-xl p-4 bg-white shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#3f6b94]">
                2006 – 2026
              </div>
              <h3 className="font-semibold mt-1">Faits vérifiés</h3>
              <p className="text-sm mt-1">
                Événements réels, datés précisément, avec une source fiable pour
                chacun (NASA, ESA, CERN, OMS, publications scientifiques).
              </p>
            </div>
            <div
              className="rounded-xl p-4 shadow-sm"
              style={{ background: "#fff6cf" }}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#8a6d00]">
                2027 – 2045
              </div>
              <h3 className="font-semibold mt-1">Futur imaginé</h3>
              <p className="text-sm mt-1">
                Projections réalistes fondées sur les recherches actuelles,
                toujours signalées « scénario prospectif, non confirmé », avec
                leur faisabilité estimée.
              </p>
            </div>
            <div className="rounded-xl p-4 bg-white shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#8a6a3b]">
                2046
              </div>
              <h3 className="font-semibold mt-1">Le hall du récit</h3>
              <p className="text-sm mt-1">
                Le point de départ de la visite et de l’histoire du voyageur :
                une fiction assumée.
              </p>
            </div>
          </div>
        </section>

        <section id="vitrines" className="py-10 border-t border-black/10">
          <h2 className="text-3xl font-semibold">Les quatre vitrines</h2>
          <p className="mt-2 opacity-80">
            Dans chaque chambre, toujours dans le même ordre, quatre objets de
            musée interactifs.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {(Object.keys(CAT) as Category[]).map((k, i) => (
              <div
                key={k}
                className="rounded-xl overflow-hidden shadow-sm bg-white"
              >
                <div
                  className="h-24 grid place-items-center text-4xl"
                  style={{
                    background: `${CAT[k].pattern}, linear-gradient(135deg, ${CAT[k].color}, #1b1713)`,
                  }}
                >
                  {CAT[k].icon}
                </div>
                <div className="p-3">
                  <div
                    className="text-xs font-bold"
                    style={{ color: CAT[k].color }}
                  >
                    VITRINE {i + 1}
                  </div>
                  <h3 className="font-semibold">{CAT[k].label}</h3>
                  <p className="text-sm mt-1">{CAT[k].def}.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="etages" className="py-10 border-t border-black/10">
          <h2 className="text-3xl font-semibold">Les étages</h2>
          <p className="mt-2 opacity-80">
            Cliquez sur une année pour entrer directement dans sa chambre.
          </p>
          <div className="mt-6 space-y-3">
            {[...museum.floors].reverse().map((f) => (
              <div key={f.id} className="flex flex-wrap items-center gap-2">
                <div className="w-28 shrink-0 text-sm font-semibold">
                  {f.label}
                </div>
                {f.rooms.map((r) => {
                  const th = themeOf(r.year);
                  return (
                    <button
                      key={r.year}
                      onClick={() => onEnter(r.year)}
                      title={r.tagline}
                      className="rounded-lg px-3 py-1.5 text-left border hover:shadow-md transition-shadow bg-white"
                      style={{ borderColor: th.color }}
                    >
                      <span
                        className="font-semibold"
                        style={{ color: th.color }}
                      >
                        {r.year}
                      </span>
                      <span className="text-xs ml-2">{r.theme}</span>
                      {r.future && (
                        <span
                          className="ml-1 text-[10px] px-1 rounded"
                          style={{ background: "#f2c200" }}
                        >
                          projection
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <section id="guide" className="py-10 border-t border-black/10">
          <JuryGuide />
          <div className="mt-8 text-center">
            <button
              onClick={() => onEnter()}
              className="px-6 py-3 rounded-xl font-semibold text-white shadow-lg"
              style={{ background: "#5e4524" }}
            >
              Commencer la visite →
            </button>
          </div>
        </section>
      </div>
      <footer className="text-center text-xs opacity-60 py-8 border-t border-black/10">
        Mémoires 2046 — musée virtuel. Contenu réel arrêté au 4 décembre 2026 ;
        les années 2027–2045 sont des projections.
      </footer>
    </main>
  );
}
