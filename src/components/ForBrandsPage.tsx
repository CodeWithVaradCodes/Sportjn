import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Briefcase, Check, Shield, Sparkles } from 'lucide-react';
import {
  ModalFlowType,
  SPORTIN_AGENCY,
  SPORTIN_CASE_STUDIES,
  SPORTIN_COMPARISON,
  SPORTIN_SERVICES,
} from '../data/metapicExactData';
import { PortalRoute } from './TwoDoorsPortal';

interface ForBrandsPageProps {
  onOpenModal: (flow: ModalFlowType) => void;
  onNavigate: (route: PortalRoute) => void;
}

export function ForBrandsPage({ onOpenModal, onNavigate }: ForBrandsPageProps) {
  return (
    <div className="bg-white text-[#1c1c1c]">
      {/* Brand Portal Hero */}
      <section className="relative bg-[#141b29] text-white pt-28 pb-20 md:pt-36 md:pb-24 px-[5%] rounded-b-[1.5rem] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 w-[44rem] h-[24rem] rounded-full bg-[#b3beeb]/15 blur-3xl"
        />
        <div className="w-layout-blockcontainer container-large w-container relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-[#ffc5ec] bg-white/10 hover:bg-white/15 px-4 py-2 rounded-full border-0 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/for-creators')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ffc5ec] hover:text-white bg-transparent border border-white/20 px-4 py-2 rounded-full cursor-pointer transition-colors"
            >
              <span>Switch to For Creators Door</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[46rem]"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b3beeb] mb-3">
              SportIN Sweden · Brand Campaigns, UGC &amp; Model Casting
            </div>
            <h1 className="text-[2.5rem] md:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-white">
              Campaigns engineered for trust, horse-sense &amp; conversion.
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#cdcdcd] leading-relaxed max-w-[42rem]">
              From Nordic collection drops with Equestrian Stockholm to all-weather UGC production for Hansbo Sport &amp; Uhip and wider wellness growth with Herbox — book creators and horse-savvy models who actually convert.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal('book-demo')}
                className="inline-flex items-center gap-2 bg-[#ffc5ec] hover:bg-[#e5a8d1] text-[#191318] font-semibold text-sm px-6 py-3.5 rounded-full border-0 cursor-pointer transition-colors"
              >
                <Briefcase className="w-4 h-4" />
                <span>Submit Campaign Brief / Book Meeting</span>
              </button>
              <a
                href="#brand-cases"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white border border-white/25 px-6 py-3.5 rounded-full no-underline transition-colors"
              >
                <span>View Case Studies</span>
              </a>
            </div>
          </motion.div>

          {/* 4 Verified Brand Proof Metrics */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-8">
            {[
              { value: SPORTIN_AGENCY.metrics.avgEngagement, label: 'Average campaign engagement rate' },
              { value: '2–3 days', label: 'Curated talent shortlist turnaround' },
              { value: SPORTIN_AGENCY.metrics.ugcAssetsDelivered, label: 'UGC & campaign assets delivered' },
              { value: '3.9x', label: 'Tracked ROAS (Equestrian Stockholm)' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="text-2xl md:text-3xl font-semibold text-[#ffc5ec] tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs md:text-sm text-[#cdcdcd] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Core SportIN Services */}
      <section className="py-20 md:py-24 px-[5%] bg-[#f7f8fc]">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="max-w-[40rem] mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
              Six Pillars Built For Growth
            </div>
            <h2 className="section-title-48 text-[#1c1c1c]">
              Full-cycle equestrian &amp; sport campaign delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPORTIN_SERVICES.map((svc) => (
              <div
                key={svc.number}
                className="rounded-2xl bg-white border border-black/8 p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold tracking-widest text-[#35445f]">
                      {svc.number}
                    </span>
                    <span className="text-[11px] font-semibold text-[#d391bd]">
                      {svc.metric}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1c1c1c] leading-snug">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4d4d4d] leading-relaxed">
                    {svc.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/8 space-y-2">
                  {svc.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2 text-xs text-[#2d323e]">
                      <Check className="w-3.5 h-3.5 text-[#35445f] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documented Partner Case Studies */}
      <section id="brand-cases" className="py-20 md:py-24 px-[5%] bg-white">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="max-w-[40rem] mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
              Documented Partner Results
            </div>
            <h2 className="section-title-48 text-[#1c1c1c]">
              Proven outcomes across Nordic launches
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SPORTIN_CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="rounded-3xl bg-[#f9f9fc] border border-black/8 p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#35445f]">
                    {cs.brand} · {cs.category}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#1c1c1c] leading-snug">
                    {cs.headline}
                  </h3>
                  <p className="mt-3 text-sm text-[#4d4d4d] leading-relaxed">
                    {cs.summary}
                  </p>
                </div>

                <div>
                  <div className="grid grid-cols-3 gap-2 py-4 border-y border-black/8">
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-lg font-semibold text-[#1c1c1c] tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-[10px] leading-tight text-[#4d4d4d] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs italic text-[#2f3542] leading-relaxed">
                    “{cs.quote}”
                  </p>
                  <div className="mt-2 text-[11px] font-semibold text-[#35445f]">
                    {cs.author} · Talent: {cs.talentNames.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SportIN vs Typical Agency Comparison + Brief CTA */}
      <section className="py-16 md:py-24 px-[5%] bg-[#f7f8fc]">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="max-w-[40rem] mb-10">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
              Agency Comparison
            </div>
            <h2 className="section-title-48 text-[#1c1c1c]">
              Why brands choose SportIN Sweden over generalist agencies
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="grid grid-cols-12 bg-[#1c1c1c] text-white text-xs font-semibold uppercase tracking-wider px-6 py-4">
              <div className="col-span-12 md:col-span-3">Dimension</div>
              <div className="col-span-12 md:col-span-5 text-[#ffc5ec]">SportIN Sweden (Skurup)</div>
              <div className="col-span-12 md:col-span-4 text-white/65 hidden md:block">Typical Lifestyle Agency</div>
            </div>
            {SPORTIN_COMPARISON.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-12 gap-4 px-6 py-5 border-t border-black/8 items-start"
              >
                <div className="col-span-12 md:col-span-3 font-semibold text-sm text-[#1c1c1c]">
                  {row.criterion}
                </div>
                <div className="col-span-12 md:col-span-5 text-sm text-[#1c1c1c] flex items-start gap-2">
                  <Shield className="w-4 h-4 text-[#d391bd] shrink-0 mt-0.5" />
                  <span>{row.sportin}</span>
                </div>
                <div className="col-span-12 md:col-span-4 text-sm text-[#6b7280]">
                  {row.typical}
                </div>
              </div>
            ))}
          </div>

          {/* Closing Brand Brief CTA */}
          <div className="mt-14 rounded-3xl bg-[#35445f] text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#ffc5ec]">
                <Sparkles className="w-4 h-4" />
                <span>Response &lt; 24h on Weekdays · {SPORTIN_AGENCY.address}</span>
              </div>
              <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-white">
                Request your tailored talent shortlist in 48 hours
              </h3>
              <p className="mt-2 text-sm text-white/80 max-w-[36rem]">
                Share your product timeline, channels, and seasonal goals — receive vetted profiles, UGC options, or horse-savvy models tailored for Nordic growth.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('book-demo')}
              className="inline-flex items-center gap-2 bg-[#ffc5ec] hover:bg-white text-[#191318] font-semibold text-sm px-7 py-3.5 rounded-full border-0 cursor-pointer transition-colors shrink-0"
            >
              <span>Book a Meeting</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
