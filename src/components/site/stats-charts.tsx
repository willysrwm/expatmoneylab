// FILE LOCATION: src/components/site/stats-charts.tsx — pure-SVG data visualizations
// for the /stats page. Server-renderable (no client JS), theme-aware (SVG text uses
// fill="currentColor" and inherits Tailwind text-* color classes). Data comes from
// src/lib/data/stats.ts, every figure carries its source on the page.
import { COST_BY_CHANNEL_Q3_2025, REMITTANCE_TREND_LMIC, SDG_COST_TARGET, TOP_RECIPIENTS_2025 } from "@/lib/data/stats";
import { CountryFlag } from "./country-flag";

const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));

/* ── Chart 1 · Area + line — money flowing home, 2019–2025 ─────────────────── */
export function TrendChart() {
  const W = 720, H = 320, L = 62, R = 20, T = 30, B = 40;
  const yMin = 480, yMax = 780;
  const x = (i: number) => L + (i * (W - L - R)) / (REMITTANCE_TREND_LMIC.length - 1);
  const y = (v: number) => T + (1 - (v - yMin) / (yMax - yMin)) * (H - T - B);
  const pts = REMITTANCE_TREND_LMIC.map((p, i) => ({ ...p, cx: x(i), cy: y(p.usd) }));
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.cx.toFixed(1)},${p.cy.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1].cx.toFixed(1)},${H - B} L${pts[0].cx.toFixed(1)},${H - B} Z`;
  const gridVals = [500, 600, 700];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Area chart: remittance flows into low- and middle-income countries grew from 551 billion dollars in 2019 to a record 728.6 billion in 2025">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00AE78" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00AE78" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id="trendLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#007A4C" />
          <stop offset="100%" stopColor="#00AE78" />
        </linearGradient>
      </defs>
      <text x={L - 8} y={T - 12} textAnchor="start" fontSize="12" fill="currentColor" className="text-muted-foreground">
        USD billions per year
      </text>
      {gridVals.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity="0.12" className="text-foreground" />
          <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="currentColor" className="text-muted-foreground">
            {v}
          </text>
        </g>
      ))}
      <path d={area} fill="url(#trendFill)" />
      <path d={line} fill="none" stroke="url(#trendLine)" strokeWidth="3" strokeLinecap="round" />
      {pts.map((p) => (
        <g key={p.year}>
          <circle cx={p.cx} cy={p.cy} r="4.5" fill="#00AE78" stroke="white" strokeWidth="1.5" />
          <text x={p.cx} y={p.cy - 10} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor" className="text-foreground">
            {fmt(p.usd)}
          </text>
          <text x={p.cx} y={H - B + 18} textAnchor="middle" fontSize="11" fill="currentColor" className="text-muted-foreground">
            {p.year}
          </text>
        </g>
      ))}
      {/* Highlight the record year */}
      <text x={pts[pts.length - 1].cx} y={T - 8} textAnchor="end" fontSize="11" fontWeight="700" fill="currentColor" className="text-primary">
        record ↑
      </text>
    </svg>
  );
}

/* ── Chart 2 · Columns — top 10 recipients, 2025 ───────────────────────────── */
export function RecipientsChart() {
  const W = 720, H = 350, L = 52, R = 12, T = 26, B = 66;
  const max = 160;
  const bw = (W - L - R) / TOP_RECIPIENTS_2025.length;
  const y = (v: number) => T + (1 - v / max) * (H - T - B);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Column chart of the ten largest remittance recipients in 2025: India leads with 150.7 billion dollars, ahead of Mexico, France, the Philippines and Egypt">
      <text x={L - 8} y={T - 10} fontSize="12" fill="currentColor" className="text-muted-foreground">
        USD billions received, 2025
      </text>
      {[0, 50, 100, 150].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity="0.12" className="text-foreground" />
          <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="currentColor" className="text-muted-foreground">
            {v}
          </text>
        </g>
      ))}
      {TOP_RECIPIENTS_2025.map((r, i) => {
        const cx = L + i * bw + bw / 2;
        const h = H - B - y(r.usd);
        return (
          <g key={r.country}>
            <rect x={cx - 17} y={y(r.usd)} width="34" height={h} rx="6" fill={i === 0 ? "url(#barGold)" : "url(#barTeal)"} />
            <text x={cx} y={y(r.usd) - 7} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor" className="text-foreground">
              {fmt(r.usd)}
            </text>
            {/* Flag image inside the SVG — emoji flags render as letter pairs on Windows. */}
            <image href={`/images/flags/${r.flag}.svg`} x={cx - 10.5} y={H - B + 7} width="21" height="14" />
            <text x={cx} y={H - B + 36} textAnchor="middle" fontSize="10" fill="currentColor" className="text-muted-foreground" transform={`rotate(-28 ${cx} ${H - B + 36})`}>
              {r.country}
            </text>
          </g>
        );
      })}
      <defs>
        <linearGradient id="barTeal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00AE78" />
          <stop offset="100%" stopColor="#007A4C" />
        </linearGradient>
        <linearGradient id="barGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB900" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── Chart 3 · Donut — their share of the top-10 total ─────────────────────── */
export function RecipientsDonut() {
  const total = TOP_RECIPIENTS_2025.reduce((s, r) => s + r.usd, 0);
  const R0 = 78, CIRC = 2 * Math.PI * R0, SW = 40;
  const COLORS = ["#F59E0B", "#007A4C", "#00AE78", "#0D9488", "#14B8A6", "#2DD4BF", "#34D399", "#059669", "#6EE7B7", "#A7F3D0"];
  const segs = TOP_RECIPIENTS_2025.map((r, i) => {
    const share = r.usd / total;
    // Prefix sum of the shares before this one (pure — no render-time mutation).
    const before = TOP_RECIPIENTS_2025.slice(0, i).reduce((s, p) => s + p.usd / total, 0);
    return { ...r, share, dash: share * CIRC, offset: -before * CIRC, color: COLORS[i % COLORS.length] };
  });

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
      <svg viewBox="0 0 220 220" className="h-56 w-56 shrink-0" role="img" aria-label="Donut chart: India alone takes about 30 percent of the money received by the ten largest recipients">
        <circle cx="110" cy="110" r={R0} fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth={SW} className="text-foreground" />
        {segs.map((s) => (
          <circle
            key={s.country}
            cx="110"
            cy="110"
            r={R0}
            fill="none"
            stroke={s.color}
            strokeWidth={SW}
            strokeDasharray={`${s.dash.toFixed(2)} ${(CIRC - s.dash).toFixed(2)}`}
            strokeDashoffset={s.offset.toFixed(2)}
            transform="rotate(-90 110 110)"
          >
            <title>{`${s.country} — ${fmt(s.usd)}B (${Math.round(s.share * 100)}%)`}</title>
          </circle>
        ))}
        <text x="110" y="103" textAnchor="middle" fontSize="13" fill="currentColor" className="text-muted-foreground">
          Top-10 total
        </text>
        <text x="110" y="126" textAnchor="middle" fontSize="21" fontWeight="800" fill="currentColor" className="text-foreground">
          ${Math.round(total)}B
        </text>
      </svg>
      <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
        {segs.map((s) => (
          <li key={s.country} className="flex items-center justify-between gap-2 border-b border-border/50 py-1">
            <span className="flex min-w-0 items-center gap-2">
              <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
              <CountryFlag code={s.flag} />
              <span className="truncate">{s.country}</span>
            </span>
            <span className="shrink-0 tabular-nums text-muted-foreground">
              ${fmt(s.usd)}B · {Math.round(s.share * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Chart 4 · Horizontal bars — what a $200 transfer costs, by channel ────── */
export function CostChannelChart() {
  const W = 720, H = 250, L = 236, R = 60, T = 14, B = 30;
  const maxPct = 16;
  const x = (v: number) => L + (v / maxPct) * (W - L - R);
  const rowH = (H - T - B) / COST_BY_CHANNEL_Q3_2025.length;
  const sdgX = x(SDG_COST_TARGET);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Horizontal bar chart of the global average cost of sending 200 dollars in Q3 2025: traditional banks 14.99 percent, global average 6.36 percent, post offices 5.58 percent, money transfer operators 4.72 percent, digital remittances 4.59 percent — all far above the UN target of 3 percent">
      {COST_BY_CHANNEL_Q3_2025.map((c, i) => {
        const yMid = T + i * rowH + rowH / 2;
        const barH = 22;
        const w = Math.max(x(c.pct) - L, 2);
        const isBank = i === 0;
        const isAvg = i === 1;
        return (
          <g key={c.channel}>
            <text x={L - 10} y={yMid + 4} textAnchor="end" fontSize="12.5" fontWeight={isAvg ? 700 : 500} fill="currentColor" className={isAvg ? "text-foreground" : "text-muted-foreground"}>
              {c.channel}
            </text>
            <rect
              x={L}
              y={yMid - barH / 2}
              width={w}
              height={barH}
              rx="6"
              fill={isBank ? "url(#costRed)" : isAvg ? "url(#costGold)" : "url(#costTeal)"}
            />
            <text x={x(c.pct) + 8} y={yMid + 4} fontSize="12" fontWeight="700" fill="currentColor" className="text-foreground">
              {c.pct.toFixed(2)}%
            </text>
          </g>
        );
      })}
      {/* SDG 10.c target marker */}
      <line x1={sdgX} x2={sdgX} y1={T - 4} y2={H - B + 6} stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 4" />
      <text x={sdgX} y={H - B + 20} textAnchor="middle" fontSize="11" fontWeight="700" fill="#F59E0B">
        UN target 3%
      </text>
      <defs>
        <linearGradient id="costRed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id="costGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FFB900" />
        </linearGradient>
        <linearGradient id="costTeal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#007A4C" />
          <stop offset="100%" stopColor="#00AE78" />
        </linearGradient>
      </defs>
    </svg>
  );
}
