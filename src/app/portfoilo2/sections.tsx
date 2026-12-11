"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { foundationFeatures, teamCards, teams, type Team } from "./content";
import styles from "./portfoilo2.module.css";

function DocumentIcon({ folder = false }: { folder?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {folder ? (
        <path d="M3 6h6l2 2h10v12H3V6Z" />
      ) : (
        <>
          <path d="M6 3h8l4 4v14H6V3Z" />
          <path d="M14 3v5h4M9 12h6M9 16h6" />
        </>
      )}
    </svg>
  );
}
function Sparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
      <path d="m20 2 .5 1.5L22 4l-1.5.5L20 6l-.5-1.5L18 4l1.5-.5L20 2Z" />
    </svg>
  );
}

type Preview = { title: string; body: string; image?: string };
function PreviewDialog({
  preview,
  onClose,
}: {
  preview: Preview | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (preview && !dialog.current?.open) dialog.current?.showModal();
    if (!preview && dialog.current?.open) dialog.current?.close();
  }, [preview]);
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className={styles.closeDialog}
        onClick={onClose}
        aria-label="Close preview"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m6 6 12 12M6 18 18 6" />
        </svg>
      </button>
      {preview && (
        <>
          {preview.image && (
            <Image
              className={styles.dialogImage}
              src={preview.image}
              alt=""
              width={900}
              height={600}
              unoptimized
            />
          )}
          <h2 id={titleId}>{preview.title}</h2>
          <p>{preview.body}</p>
        </>
      )}
    </dialog>
  );
}

export function CreativeCollage({
  primaryHeading = false,
}: {
  primaryHeading?: boolean;
}) {
  const Heading = primaryHeading ? "h1" : "h2";
  const [synced, setSynced] = useState(true);
  const [preview, setPreview] = useState<Preview | null>(null);
  const cards = [
    {
      className: styles.roadster,
      image: "red-roadster",
      width: 339,
      height: 259,
      label: "Red roadster with an asset processing preview at 78%",
      title: "Creative in motion",
    },
    {
      className: styles.suv,
      image: "night-suv",
      width: 280,
      height: 318,
      label: "Black and white photograph of a city SUV at night",
      title: "A new perspective",
    },
    {
      className: styles.audio,
      image: "red-scene",
      width: 318,
      height: 217,
      label: "A silhouette against a vivid red wall, labeled Audio and Music",
      title: "A little more feeling",
    },
    {
      className: styles.brandVoice,
      image: "gold-car",
      width: 378,
      height: 257,
      label: "A gold luxury car in a dark studio, labeled Brand Voice",
      title: "An unmistakable voice",
    },
    {
      className: styles.phone,
      image: "phone",
      width: 359,
      height: 237,
      label: "A hand holding a white smartphone with a transparent back",
      title: "Every detail connected",
    },
  ];
  return (
    <section className={styles.collage} aria-labelledby="creative-title">
      <Heading id="creative-title" className={styles.creativeTitle}>
        Creative
        <br />
        Intelligence
      </Heading>
      {cards.map((card) => (
        <button
          key={card.image}
          type="button"
          className={styles.collageCard + " " + card.className}
          aria-label={"Preview " + card.label}
          onClick={() =>
            setPreview({
              title: card.title,
              body: "The right asset, with the context your team needs to bring it to life.",
              image: "/portfoilo2/" + card.image + ".webp",
            })
          }
        >
          <Image
            src={"/portfoilo2/" + card.image + ".webp"}
            alt={card.label}
            width={card.width}
            height={card.height}
            unoptimized
            sizes="(max-width: 680px) 44vw, 30vw"
          />
        </button>
      ))}
      <div className={styles.syncCard}>
        <div className={styles.syncHeader}>
          <span>Auto-Sync</span>
          <button
            type="button"
            role="switch"
            aria-label="Auto-sync Creative Cloud"
            aria-checked={synced}
            className={styles.syncSwitch}
            onClick={() => setSynced(!synced)}
          >
            <span />
          </button>
        </div>
        <div className={styles.syncDetails}>
          <span className={styles.cloudIcon} aria-hidden="true">
            {"{↕}"}
          </span>
          <p>
            <strong>Creative Cloud</strong>
            <span>{synced ? "Connected" : "Paused"}</span>
          </p>
        </div>
      </div>
      <div className={styles.commentCard}>
        <span className={styles.avatar} aria-hidden="true" />
        <p>
          <strong>Alex Morgan</strong>
          <span>This is so good!!!!</span>
        </p>
      </div>
      <PreviewDialog preview={preview} onClose={() => setPreview(null)} />
    </section>
  );
}

const files = [
  {
    name: "Lumio_Strategy",
    color: "#ff542e",
    body: "The shared foundation: audience, positioning, goals, and the ideas that make the brand distinct.",
  },
  {
    name: "BrandBook_v2",
    color: "#ad16b1",
    body: "A shared guide to the brand's visual language, typography, colors, and tone of voice.",
  },
  {
    name: "Campaign_Assets",
    color: "#ff4260",
    body: "Approved imagery, layouts, and creative for the next campaign.",
  },
  {
    name: "Q3_Performance",
    color: "#ff7135",
    body: "Sample context and insights that inform the next creative brief.",
  },
];

function FoundationVisual({ selected }: { selected: number }) {
  const [preview, setPreview] = useState<Preview | null>(null);
  let content: ReactNode;
  if (selected === 0)
    content = (
      <div className={styles.filesCard}>
        <div className={styles.filesHeader}>
          <strong>Files</strong>
          <span aria-hidden="true">•••</span>
        </div>
        {files.map((file, index) => (
          <button
            type="button"
            key={file.name}
            className={styles.fileRow}
            onClick={() => setPreview({ title: file.name, body: file.body })}
          >
            <span style={{ color: file.color }}>
              <DocumentIcon folder={index === 0} />
            </span>
            <span>{file.name}</span>
          </button>
        ))}
      </div>
    );
  else if (selected === 1)
    content = (
      <div className={styles.filesCard + " " + styles.contextCard}>
        <span className={styles.smallLabel}>YOUR BRAND, IN CONTEXT</span>
        <h3>
          The right idea.
          <br />
          The right moment.
        </h3>
        <div className={styles.contextSearch}>
          Find assets for the Pro launch <Sparkle />
        </div>
        <div className={styles.contextResult}>
          <span className={styles.contextThumbnail} />
          <p>
            <strong>Pro launch campaign</strong>
            <span>Assets, strategy, and guidelines</span>
          </p>
        </div>
      </div>
    );
  else
    content = (
      <div className={styles.filesCard}>
        <div className={styles.filesHeader}>
          <strong>Shared with your team</strong>
          <span className={styles.approved}>Approved</span>
        </div>
        {teams.map((team, index) => (
          <div className={styles.distributionRow} key={team}>
            <span
              className={styles.teamInitial}
              style={{
                background:
                  "color-mix(in srgb, " +
                  ["#ede8ff", "#ffe3e5", "#e3f1ff", "#e8efdf"][index] +
                  " 35%, var(--surface-raised))",
              }}
            >
              {team[0]}
            </span>
            <strong>{team}</strong>
            <span>Can view</span>
          </div>
        ))}
        <p className={styles.distributionNote}>
          One source. Always up to date.
        </p>
      </div>
    );
  return (
    <div
      className={styles.foundationVisual}
      id="foundation-visual"
      aria-live="polite"
    >
      {content}
      <PreviewDialog preview={preview} onClose={() => setPreview(null)} />
    </div>
  );
}

export function FoundationSection() {
  // Match the selected reference image's Contextual Intelligence state.
  const [selected, setSelected] = useState(1);
  return (
    <section className={styles.features} aria-labelledby="foundation-heading">
      <div className={styles.featureRow}>
        <FoundationVisual selected={selected} />
        <div className={styles.featureCopy}>
          <h2 id="foundation-heading">
            The intelligent foundation
            <br />
            for your brand.
          </h2>
          <div className={styles.featureList}>
            {foundationFeatures.map((feature, index) => (
              <button
                key={feature.title}
                type="button"
                className={styles.featureButton}
                data-active={selected === index}
                aria-pressed={selected === index}
                aria-controls="foundation-visual"
                onClick={() => setSelected(index)}
              >
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  const [team, setTeam] = useState<Team>("Strategy");
  const [preview, setPreview] = useState<Preview | null>(null);
  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % teams.length;
    else if (event.key === "ArrowLeft")
      next = (index + teams.length - 1) % teams.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = teams.length - 1;
    else return;
    event.preventDefault();
    setTeam(teams[next]);
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  }
  return (
    <section className={styles.teams} aria-labelledby="teams-heading">
      <h2 id="teams-heading">Built for every team.</h2>
      <div
        className={styles.teamTabs}
        role="tablist"
        aria-label="Explore by team"
      >
        {teams.map((item, index) => (
          <button
            type="button"
            role="tab"
            key={item}
            id={"team-tab-" + item}
            aria-controls="team-panel"
            aria-selected={team === item}
            tabIndex={team === item ? 0 : -1}
            onClick={() => setTeam(item)}
            onKeyDown={(event) => changeTab(event, index)}
          >
            {item}
          </button>
        ))}
      </div>
      <div
        className={styles.teamGrid}
        role="tabpanel"
        id="team-panel"
        aria-labelledby={"team-tab-" + team}
      >
        {teamCards[team].map((card) => (
          <button
            type="button"
            key={card.title}
            className={styles.teamCard}
            onClick={() =>
              setPreview({ title: card.title, body: card.description })
            }
          >
            <Image
              src={"/portfoilo2/" + card.artwork + ".webp"}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 680px) 90vw, 46vw"
            />
            <span className={styles.teamCardCopy}>
              <strong>{card.title}</strong>
              <span>{card.description}</span>
            </span>
          </button>
        ))}
      </div>
      <PreviewDialog preview={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
