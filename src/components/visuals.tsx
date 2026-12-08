import Image from "next/image";
import type { Project } from "@/data/portfolio";
export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M50 5v90M5 50h90M18 18l64 64M18 82l64-64"
        stroke="currentColor"
        strokeWidth="16"
      />
    </svg>
  );
}
export function Flower() {
  return (
    <svg
      className="hero-flower"
      viewBox="0 0 500 500"
      role="img"
      aria-label="Sculptural orange flower, an experiment in form and feeling"
    >
      <defs>
        <radialGradient id="petal" cx=".3" cy=".25" r=".9">
          <stop stopColor="#ffbc80" />
          <stop offset=".37" stopColor="#fc713d" />
          <stop offset=".72" stopColor="#d9391c" />
          <stop offset="1" stopColor="#8e210d" />
        </radialGradient>
        <radialGradient id="core">
          <stop stopColor="#ffa76a" />
          <stop offset=".6" stopColor="#ed582c" />
          <stop offset="1" stopColor="#ae2e12" />
        </radialGradient>
        <filter id="shadow">
          <feDropShadow
            dx="3"
            dy="9"
            stdDeviation="9"
            floodColor="#6f2411"
            floodOpacity=".22"
          />
        </filter>
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".7"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".12" />
          </feComponentTransfer>
          <feComposite operator="in" in2="SourceAlpha" />
          <feBlend in="SourceGraphic" mode="soft-light" />
        </filter>
      </defs>
      <g filter="url(#shadow)">
        <g filter="url(#grain)">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse
              key={i}
              cx="250"
              cy="152"
              rx="57"
              ry="115"
              fill="url(#petal)"
              transform={`rotate(${i * 45} 250 250)`}
            />
          ))}
          <circle cx="250" cy="250" r="64" fill="url(#core)" />
          <circle cx="237" cy="233" r="17" fill="#ffc38e" opacity=".25" />
        </g>
      </g>
    </svg>
  );
}
export function ProjectVisual({ variant }: { variant: Project["visual"] }) {
  if (variant === "forma")
    return (
      <div
        className="project-art art-forma"
        aria-label="Forma banking dashboard and debit card concept"
        role="img"
      >
        <div className="finance-window">
          <div className="finance-sidebar">
            <b>f.</b>
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="finance-main">
            <div className="mock-nav">
              <b>Overview</b>
              <span>Good morning, Alex ☀</span>
              <span className="mock-avatar">A</span>
            </div>
            <div className="balance">
              <span>Total balance</span>
              <strong>
                $24,680<span>.00</span>
              </strong>
              <small>+ 12.8% this month</small>
            </div>
            <div className="finance-bottom">
              <div className="chart">
                <span>Money in, money out</span>
                <div className="bars">
                  {[45, 70, 54, 90, 62, 77, 100, 72, 88, 63, 95, 80].map(
                    (h, i) => (
                      <i key={i} style={{ height: `${h}%` }} />
                    ),
                  )}
                </div>
                <small>JAN　 FEB　 MAR　 APR　 MAY　 JUN</small>
              </div>
              <div className="transactions">
                <span>Recent activity</span>
                <p>
                  ◉ &nbsp; Notion <b>−$12.00</b>
                </p>
                <p>
                  ◈ &nbsp; Studio <b>+$2,400</b>
                </p>
                <p>
                  ◉ &nbsp; Coffee <b>−$4.50</b>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bank-card">
          <b>
            forma<span>®</span>
          </b>
          <span className="card-chip">▥</span>
          <div>
            •••• &nbsp; 2048 <span>VISA</span>
          </div>
        </div>
        <span className="art-caption">
          A little more clarity. A lot more possibility.
        </span>
      </div>
    );
  if (variant === "aura")
    return (
      <div
        className="project-art art-aura"
        role="img"
        aria-label="Aura Studio homeware website with warm interior photography"
      >
        <div className="aura-window">
          <div className="aura-nav">
            <b>
              aura<span>®</span>
            </b>
            <span>Objects　 Our story　 Journal</span>
            <small>Bag (0)</small>
          </div>
          <div className="aura-body">
            <div className="aura-copy">
              <small>CONSIDERED OBJECTS. EVERYDAY LIVING.</small>
              <h3>
                Less, but
                <br />
                <em>better.</em>
              </h3>
              <p>
                Make space for the things
                <br />
                that make you feel at home.
              </p>
              <span>Explore the collection</span>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
              alt="Sunlit living room with sculptural furniture"
              width={650}
              height={750}
            />
          </div>
          <div className="aura-footer">
            Thoughtfully made. Beautifully lived.
          </div>
        </div>
        <span className="aura-sticker">
          a little
          <br />
          <em>everyday</em>
          <br />
          extraordinary.
        </span>
      </div>
    );
  if (variant === "offscript")
    return (
      <div
        className="project-art art-offscript"
        role="img"
        aria-label="Offscript independent magazine editorial website"
      >
        <div className="editorial-window">
          <div className="editorial-nav">
            INDEPENDENT MINDS. UNFILTERED IDEAS.<span>ISSUE 04 / 2025</span>
          </div>
          <h3>
            offscript<span>®</span>
          </h3>
          <div className="editorial-grid">
            <div className="editorial-cover">
              <span>
                STAY
                <br />A LITTLE
                <br />
                <em>STRANGE.</em>
              </span>
              <Asterisk />
            </div>
            <div>
              <small>PEOPLE & PERSPECTIVES</small>
              <h4>
                The art of
                <br />
                doing your
                <br />
                own thing.
              </h4>
              <p>
                Conversations with people
                <br />
                taking the road less travelled.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div
      className="project-art art-terrain"
      role="img"
      aria-label="Terrain travel website with a mountain landscape"
    >
      <Image
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85"
        alt="Dramatic mountain peaks above the clouds"
        fill
        sizes="(max-width: 700px) 100vw, 50vw"
      />
      <div className="terrain-window">
        <div className="terrain-nav">
          <b>terrain.</b>
          <span>Journeys　 Our story　 Explore</span>
        </div>
        <h3>
          Somewhere
          <br />
          <em>less ordinary.</em>
        </h3>
        <p>For the feeling. For the stories. For the journey.</p>
        <span className="terrain-button">Find your next chapter</span>
        <small>THE DOLOMITES, ITALY — 46.4983° N, 11.3548° E</small>
      </div>
    </div>
  );
}
