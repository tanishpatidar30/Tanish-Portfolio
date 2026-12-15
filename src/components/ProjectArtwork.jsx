export default function ProjectArtwork({ type, title }) {
  if (type === 'mlops') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#07122b] via-[#0b1836] to-[#081024] px-5 pt-11 pb-3">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-blue-500/20 blur-2xl" />
        <div className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-cyan-400/15 blur-2xl" />
        <svg
          viewBox="0 0 360 180"
          role="img"
          aria-label={`${title} pipeline architecture visual`}
          className="relative z-10 h-full w-full"
        >
          <defs>
            <linearGradient id="mlLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {/* Pipeline Connectors */}
          <path
            d="M 48 62 L 122 62 L 196 62 L 270 62 L 316 62"
            stroke="url(#mlLine)"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
            opacity="0.7"
          />
          {/* Nodes */}
          {[
            { x: 48, label: 'DATA' },
            { x: 122, label: 'TRAIN' },
            { x: 196, label: 'MLFLOW' },
            { x: 270, label: 'API' },
          ].map((node) => (
            <g key={node.label} transform={`translate(${node.x}, 62)`}>
              <rect
                x="-26"
                y="-18"
                width="52"
                height="36"
                rx="8"
                fill="#0f1e3f"
                stroke="#3b82f6"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <circle cx="0" cy="-4" r="3.5" fill="#38bdf8" />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
          {/* Drift Monitoring Curve */}
          <rect
            x="24"
            y="108"
            width="312"
            height="54"
            rx="10"
            fill="#09132c"
            stroke="#1e3a8a"
            strokeWidth="1"
          />
          <path
            d="M 38 144 Q 80 120 124 138 T 208 128 T 288 134 T 324 122"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          <text
            x="38"
            y="123"
            fill="#93c5fd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            DRIFT &amp; TELEMETRY STREAM
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'fintech') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#090f28] via-[#10163b] to-[#0a1026] px-5 pt-11 pb-3">
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/20 blur-2xl" />
        <svg
          viewBox="0 0 360 180"
          role="img"
          aria-label={`${title} approval workflow and architecture visual`}
          className="relative z-10 h-full w-full"
        >
          {/* Left: Prototype Box */}
          <rect
            x="16"
            y="22"
            width="146"
            height="136"
            rx="10"
            fill="#0c1532"
            stroke="#6366f1"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <text x="28" y="42" fill="#a5b4fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            LOCAL PROTOTYPE
          </text>
          <text x="28" y="56" fill="#f8fafc" fontSize="10" fontFamily="Space Grotesk, sans-serif">
            Flask + SQLite
          </text>
          {['Member Request', 'Treasurer Audit', 'Faculty Approval'].map((step, idx) => (
            <g key={step} transform={`translate(28, ${72 + idx * 26})`}>
              <rect width="122" height="19" rx="5" fill="#17234b" stroke="#4f46e5" strokeOpacity="0.4" />
              <circle cx="11" cy="9.5" r="3" fill="#60a5fa" />
              <text x="21" y="12.5" fill="#e2e8f0" fontSize="8" fontFamily="Inter, sans-serif">
                {step}
              </text>
            </g>
          ))}

          {/* Bridge Arrow */}
          <path d="M 166 90 L 194 90" stroke="#818cf8" strokeWidth="2" strokeDasharray="3 3" />
          <polygon points="192,85 200,90 192,95" fill="#818cf8" />

          {/* Right: Proposed AWS Blueprint */}
          <rect
            x="202"
            y="22"
            width="142"
            height="136"
            rx="10"
            fill="#0b132b"
            stroke="#38bdf8"
            strokeOpacity="0.4"
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />
          <text x="214" y="42" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono, monospace">
            PROPOSED AWS DESIGN
          </text>
          {[
            ['API GW', 'Lambda'],
            ['DynamoDB', 'S3 + KMS'],
            ['Cognito', 'CloudTrail'],
          ].map((row, rIdx) => (
            <g key={rIdx} transform={`translate(214, ${56 + rIdx * 31})`}>
              <rect width="55" height="22" rx="5" fill="#111d3f" stroke="#3b82f6" strokeOpacity="0.35" />
              <text x="27.5" y="14" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                {row[0]}
              </text>
              <rect x="63" width="55" height="22" rx="5" fill="#111d3f" stroke="#8b5cf6" strokeOpacity="0.35" />
              <text x="90.5" y="14" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                {row[1]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (type === 'game') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#061329] via-[#0c1a3e] to-[#171238] px-5 pt-11 pb-3">
        <div className="absolute -bottom-8 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-sky-500/20 blur-2xl" />
        <svg
          viewBox="0 0 360 180"
          role="img"
          aria-label={`${title} flight path and HUD visual`}
          className="relative z-10 h-full w-full"
        >
          {/* Horizon Arcs */}
          <path d="M 20 155 Q 180 65 340 155" fill="none" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M 45 162 Q 180 95 315 162" fill="none" stroke="#8b5cf6" strokeOpacity="0.25" strokeWidth="1.5" />

          {/* Flight Trajectory */}
          <path
            d="M 34 134 C 100 130, 145 55, 226 68 C 266 74, 294 50, 324 38"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />

          {/* Stylized Aircraft Vector */}
          <g transform="translate(226, 68) rotate(-14)">
            <polygon points="18,0 -12,-9 -6,0 -12,9" fill="#f8fafc" stroke="#38bdf8" strokeWidth="1.5" />
          </g>

          {/* Audio Equalizer Bars */}
          <g transform="translate(26, 26)">
            <rect width="106" height="34" rx="8" fill="#091533" stroke="#38bdf8" strokeOpacity="0.35" />
            <text x="12" y="15" fill="#7dd3fc" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              AUDIO ENGINE
            </text>
            {[10, 18, 12, 22, 15, 20, 11].map((h, idx) => (
              <rect
                key={idx}
                x={14 + idx * 12}
                y={30 - h * 0.45}
                width="6"
                height={h * 0.45}
                rx="2"
                fill={idx % 2 === 0 ? '#38bdf8' : '#a78bfa'}
              />
            ))}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'mobility') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#061529] via-[#0a1b36] to-[#0f1333] px-5 pt-11 pb-3">
        <div className="absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-2xl" />
        <svg
          viewBox="0 0 360 180"
          role="img"
          aria-label={`${title} context-aware advisory concept visual`}
          className="relative z-10 h-full w-full"
        >
          {/* Speedometer / Radar Arc */}
          <g transform="translate(180, 112)">
            <path
              d="M -76 0 A 76 76 0 0 1 76 0"
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M -76 0 A 76 76 0 0 1 36 -66"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="0" cy="0" r="6" fill="#60a5fa" />
            <line x1="0" y1="0" x2="26" y2="-46" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
            <text x="0" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">
              CONCEPTUAL ADVISORY DIAL
            </text>
          </g>

          {/* Context Pills */}
          {[
            { x: 22, y: 24, text: 'GPS CONTEXT' },
            { x: 248, y: 24, text: 'WEATHER FEED' },
            { x: 24, y: 136, text: 'HAZARD RADAR' },
            { x: 248, y: 136, text: 'RISK SCORING' },
          ].map((tag) => (
            <g key={tag.text} transform={`translate(${tag.x}, ${tag.y})`}>
              <rect width="90" height="22" rx="6" fill="#0d1b3e" stroke="#38bdf8" strokeOpacity="0.4" />
              <text
                x="45"
                y="14"
                textAnchor="middle"
                fill="#93c5fd"
                fontSize="7.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {tag.text}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // Default: Pramaan AI
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#110c2a] via-[#14133a] to-[#0a132c] px-5 pt-11 pb-3">
      <div className="absolute -top-10 right-6 h-40 w-40 rounded-full bg-violet-500/20 blur-2xl" />
      <svg
        viewBox="0 0 360 180"
        role="img"
        aria-label={`${title} skill passport and competency mapping visual`}
        className="relative z-10 h-full w-full"
      >
        {/* Competency Hexagon */}
        <g transform="translate(96, 90)">
          <polygon
            points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27"
            fill="none"
            stroke="#8b5cf6"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <polygon
            points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17"
            fill="none"
            stroke="#60a5fa"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <polygon
            points="0,-46 40,-18 28,26 0,38 -36,16 -24,-22"
            fill="#8b5cf6"
            fillOpacity="0.22"
            stroke="#a78bfa"
            strokeWidth="2"
          />
          <text x="0" y="72" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="JetBrains Mono, monospace">
            COMPETENCY GRAPH
          </text>
        </g>

        {/* Digital Skill Passport Card */}
        <g transform="translate(178, 28)">
          <rect width="160" height="124" rx="10" fill="#0d1333" stroke="#a78bfa" strokeOpacity="0.5" strokeWidth="1.5" />
          <text x="14" y="24" fill="#ddd6fe" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            DIGITAL SKILL PASSPORT
          </text>
          <line x1="14" y1="34" x2="146" y2="34" stroke="#4c1d95" strokeOpacity="0.6" />
          {[
            'Rubric AI Analysis',
            'GitHub Repo Evidence',
            'Gap Identification',
            'Explainable Matching',
          ].map((item, idx) => (
            <g key={item} transform={`translate(14, ${48 + idx * 19})`}>
              <circle cx="5" cy="4" r="3" fill="#ec4899" fillOpacity="0.85" />
              <text x="15" y="7" fill="#e2e8f0" fontSize="8.5" fontFamily="Inter, sans-serif">
                {item}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
