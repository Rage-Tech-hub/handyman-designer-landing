import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Download,
  ExternalLink,
  AlertCircle,
  Target,
  BarChart3,
  ListChecks,
  ShieldAlert
} from 'lucide-react';
import {
  STAGE_1_FACTS,
  CONVERSION_AUDIT_PROBLEMS,
  COMPETITORS,
  PAIN_POINTS_MINED,
  FIVE_STAR_LANGUAGE,
  UNKNOWN_OWNER_ITEMS,
  AB_TEST_PLAN,
  TRACKING_PLAN,
  EvidenceStatus
} from '../data/auditData';

interface TrackedEvent {
  time: string;
  event: string;
  detail: string;
}

interface StrategyBriefViewProps {
  onDownloadHtml: () => void;
  trackedEvents: TrackedEvent[];
}

function StatusBadge({ status }: { status: EvidenceStatus }) {
  const styles: Record<EvidenceStatus, string> = {
    VERIFIED: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    INFERRED: 'bg-sky-100 text-sky-900 border-sky-200',
    UNKNOWN: 'bg-amber-100 text-amber-900 border-amber-200'
  };
  return (
    <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded border ${styles[status]}`}>
      {status}
    </span>
  );
}

export const StrategyBriefView: React.FC<StrategyBriefViewProps> = ({
  onDownloadHtml,
  trackedEvents
}) => {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = UNKNOWN_OWNER_ITEMS.filter((i) => checkedIds[i.id]).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="bg-white border border-[#DDD7CD] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#9A431E] mb-1">
            Conversion Strategy &amp; Deliverables · Stages 1–3 &amp; Stage 5
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#181715]">
            Handyman Designer (London) — Audit, Positioning &amp; Launch Plan
          </h1>
          <p className="text-sm sm:text-base text-[#524E48] mt-2 max-w-3xl">
            Every factual claim below is strictly labeled as <strong>VERIFIED</strong>, <strong>INFERRED</strong>, or <strong>UNKNOWN</strong>. No fake reviews, prices, license numbers, or logos have been invented.
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadHtml}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#9A431E] hover:bg-[#7D3516] text-white font-semibold text-sm shrink-0 cursor-pointer transition"
        >
          <Download className="h-4 w-4" />
          Download Single-File HTML (Stage 4)
        </button>
      </div>

      {/* STAGE 1 */}
      <section className="bg-white border border-[#DDD7CD] rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#181715]">
            Stage 1: Business &amp; Brand Audit
          </h2>
          <p className="text-sm text-[#524E48] mt-1">
            Audit of Handyman Designer (@handymandesigner) in London based on live web research.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#DDD7CD] text-[#524E48]">
                <th className="py-2.5 pr-4 font-semibold">Attribute</th>
                <th className="py-2.5 pr-4 font-semibold">Status</th>
                <th className="py-2.5 pr-4 font-semibold">Findings</th>
                <th className="py-2.5 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE6]">
              {STAGE_1_FACTS.map((fact) => (
                <tr key={fact.label} className="align-top">
                  <td className="py-3 pr-4 font-semibold text-[#181715] whitespace-nowrap">
                    {fact.label}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <StatusBadge status={fact.status} />
                  </td>
                  <td className="py-3 pr-4 text-[#524E48]">{fact.value}</td>
                  <td className="py-3 text-xs text-[#524E48] break-all max-w-xs">
                    {fact.source.startsWith('http') ? (
                      <a
                        href={fact.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline text-[#9A431E]"
                      >
                        Source <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      fact.source
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#181715] mb-3">
            Current Site / Funnel Conversion Audit (Top 5 Problems Ranked by Revenue Impact)
          </h3>
          <div className="space-y-2.5">
            {CONVERSION_AUDIT_PROBLEMS.map((item) => (
              <div
                key={item.rank}
                className="flex gap-3 bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-4 text-sm"
              >
                <span className="w-6 h-6 rounded-full bg-[#1F2421] text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {item.rank}
                </span>
                <div>
                  <div className="font-bold text-[#181715]">{item.problem}</div>
                  <div className="text-[#524E48] mt-0.5">{item.impact}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 2 */}
      <section className="bg-white border border-[#DDD7CD] rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#181715]">
            Stage 2: London Competitor Analysis &amp; Review Mining
          </h2>
          <p className="text-sm text-[#524E48] mt-1">
            Selected 5 active London handyman services appearing in &ldquo;best handyman service London&rdquo;, Checkatrade London, and Trustpilot UK handyman searches (covering both multi-trade fleets and Checkatrade-listed London trades).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#DDD7CD] text-[#524E48]">
                <th className="py-2.5 pr-3 font-semibold">Competitor</th>
                <th className="py-2.5 pr-3 font-semibold">Ratings &amp; Reviews</th>
                <th className="py-2.5 pr-3 font-semibold">Offer / CTA</th>
                <th className="py-2.5 pr-3 font-semibold">Pricing Transparency</th>
                <th className="py-2.5 font-semibold">Standout Strength</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE6]">
              {COMPETITORS.map((comp) => (
                <tr key={comp.name} className="align-top">
                  <td className="py-3 pr-3 font-semibold text-[#181715]">
                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#9A431E]"
                    >
                      {comp.name}
                    </a>
                    <div className="text-[11px] font-normal text-[#524E48] mt-1">
                      <StatusBadge status="VERIFIED" />
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-[#524E48]">{comp.ratingAndReviews}</td>
                  <td className="py-3 pr-3 text-[#524E48]">
                    <div>{comp.headlineOrOffer}</div>
                    <div className="text-xs text-[#181715] mt-1">
                      <strong>CTA:</strong> {comp.primaryCta}
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-[#524E48]">{comp.pricingTransparency}</td>
                  <td className="py-3 text-[#524E48]">{comp.standoutStrength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-5">
            <h3 className="font-bold text-[#181715] mb-3 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-[#9A431E]" />
              1–3★ Market Pain Points (Mined from Trustpilot &amp; Checkatrade)
            </h3>
            <div className="space-y-3 text-sm">
              {PAIN_POINTS_MINED.map((p) => (
                <div key={p.theme}>
                  <div className="font-semibold text-[#181715]">{p.theme}</div>
                  <p className="text-[#524E48] text-xs leading-relaxed mt-0.5">{p.evidence}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-5">
            <h3 className="font-bold text-[#181715] mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-emerald-700" />
              What 5★ Customers Actually Value (Exact Language)
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#524E48]">
              {FIVE_STAR_LANGUAGE.map((quote) => (
                <li key={quote} className="bg-white border border-[#DDD7CD] rounded-lg p-3">
                  {quote}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* STAGE 3 & ONE-PAGE STRATEGY BRIEF */}
      <section className="bg-white border border-[#DDD7CD] rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#181715]">
            Stage 3 &amp; Stage 5: Gaps, Positioning &amp; One-Page Strategy Brief
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div className="bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-5 space-y-2">
            <h3 className="font-bold text-[#181715]">Weaknesses vs. London Competitors (Blunt Ranking)</h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-[#524E48]">
              <li><strong>Zero review moat:</strong> 0 public reviews vs. Silver Saints (1,145+ Google / 1,303 Checkatrade).</li>
              <li><strong>No Google Business Profile or website:</strong> Invisible to local search intent.</li>
              <li><strong>No published £ pricing:</strong> Top competitors publish half-hour or hourly rates upfront.</li>
              <li><strong>Portuguese-only directory pitch:</strong> Limits reach to London&apos;s wider homeowner/landlord market.</li>
            </ol>
          </div>

          <div className="bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-5 space-y-2">
            <h3 className="font-bold text-[#181715]">Unclaimed Positioning &amp; Core Offer</h3>
            <p className="text-[#524E48]">
              <strong>Unclaimed Position:</strong> Big fleets sell speed (&ldquo;same-day&rdquo;) but get slammed in 1★ reviews for rotating strangers, 4-hour arrival windows, and surprise add-ons—and none combine <em>interior design judgement</em> with <em>multi-trade handyman execution</em>.
            </p>
            <p className="text-[#181715] font-medium pt-1">
              <strong>Positioning Statement:</strong> For London residents &amp; landlords who care how their flat looks, Handyman Designer delivers interior-designer precision and multi-trade execution in one tidy visit—directly with Roberson, with upfront written estimates.
            </p>
            <p className="text-[#524E48]">
              <strong>Core Offer:</strong> <em>Photo-Quote &amp; Upfront Written Estimate Before Arrival</em> (Primary CTA: 3-Field Quote Form / WhatsApp Photo Quote; Secondary CTA: Direct Call <code>+44 7466 999421</code>).
            </p>
          </div>
        </div>
      </section>

      {/* CHECKPOINT: PRE-LAUNCH CHECKLIST */}
      <section className="bg-amber-50/70 border border-amber-300 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#181715] flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-800" />
              Checkpoint &amp; Stage 5 Pre-Launch Placeholder Checklist
            </h2>
            <p className="text-sm text-[#524E48]">
              Every UNKNOWN item Roberson must supply or approve before sending paid traffic (Google Ads / Meta Ads / QR flyers) to this page.
            </p>
          </div>
          <span className="text-xs font-bold bg-amber-200 text-amber-950 px-3 py-1 rounded-full w-fit">
            {completedCount} / {UNKNOWN_OWNER_ITEMS.length} Supplied
          </span>
        </div>

        <div className="space-y-2.5">
          {UNKNOWN_OWNER_ITEMS.map((item) => {
            const done = !!checkedIds[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition cursor-pointer ${
                  done
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-white border-amber-200 hover:border-amber-400'
                }`}
              >
                {done ? (
                  <CheckSquare className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <Square className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
                )}
                <div className="text-sm">
                  <div className={`font-bold ${done ? 'line-through text-emerald-900' : 'text-[#181715]'}`}>
                    {item.item}
                  </div>
                  <div className="text-[#524E48] text-xs mt-0.5">{item.whyNeeded}</div>
                  <div className="text-xs text-amber-900 mt-1">
                    <strong>Current Placeholder:</strong> {item.placeholderUsed}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* STAGE 5: A/B TEST PLAN & TRACKING PLAN */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white border border-[#DDD7CD] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#181715] flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-[#9A431E]" />
            Stage 5: A/B Test Plan (Ranked by Expected Impact)
          </h2>
          <div className="space-y-4">
            {AB_TEST_PLAN.map((test) => (
              <div key={test.rank} className="bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-4 text-sm">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-[#181715]">
                    #{test.rank} · {test.testName}
                  </span>
                </div>
                <p className="text-xs text-[#524E48] leading-relaxed mb-2">{test.hypothesis}</p>
                <div className="text-xs text-[#181715]">
                  <strong>Metric:</strong> {test.primaryMetric} ·{' '}
                  <span className="text-[#9A431E] font-semibold">{test.expectedImpact}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#DDD7CD] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#181715] flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#9A431E]" />
            Stage 5: Tracking Plan &amp; Benchmark
          </h2>
          <div className="space-y-2.5 text-sm">
            {TRACKING_PLAN.events.map((ev) => (
              <div key={ev.event} className="bg-[#F8F6F2] border border-[#DDD7CD] rounded-xl p-3.5">
                <div className="font-mono text-xs font-bold text-[#9A431E]">{ev.event}</div>
                <div className="text-xs text-[#181715] mt-1">{ev.trigger}</div>
                <div className="text-[11px] text-[#524E48] mt-0.5">Destination: {ev.destination}</div>
              </div>
            ))}
          </div>
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 text-xs text-sky-950 leading-relaxed">
            <strong>Conversion Rate Benchmark:</strong> {TRACKING_PLAN.benchmark}
          </div>

          <div className="border-t border-[#EFECE6] pt-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#524E48] mb-2">
              Live Session Event Log ({trackedEvents.length} recorded on Landing Page)
            </div>
            {trackedEvents.length === 0 ? (
              <p className="text-xs text-[#524E48]">
                Interact with the Landing Page (submit the quote form, click Call, WhatsApp, or FAQ) to see tracked events appear here.
              </p>
            ) : (
              <ul className="space-y-1.5 max-h-36 overflow-y-auto text-xs font-mono">
                {trackedEvents.map((ev, i) => (
                  <li key={`${ev.time}-${i}`} className="bg-[#F8F6F2] px-2.5 py-1.5 rounded border border-[#DDD7CD]">
                    [{ev.time}] <span className="text-[#9A431E] font-bold">{ev.event}</span> — {ev.detail}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
