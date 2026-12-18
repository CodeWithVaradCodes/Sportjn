import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import {
  ModalFlowType,
  SPORTIN_AGENCY,
  SPORTIN_CREATORS,
} from '../data/metapicExactData';
import { PortalRoute } from './TwoDoorsPortal';

interface ForCreatorsPageProps {
  onOpenModal: (flow: ModalFlowType) => void;
  onNavigate: (route: PortalRoute) => void;
}

const DISCIPLINES = ['All', 'Show Jumping', 'Dressage', 'Icelandic Horse', 'Wider Sport'] as const;

const CREATOR_BENEFITS = [
  {
    num: '01',
    title: 'Proactive Nordic & European Pitching',
    desc: 'We pitch your profile directly to trusted equestrian, outerwear, and wellness labels so you stop chasing inbound DMs.',
  },
  {
    num: '02',
    title: 'Contract, Fee & Exclusivity Protection',
    desc: 'Every usage right, whitelisting clause, and category lock-out is reviewed before you sign — driving +65% avg Year-1 contract value.',
  },
  {
    num: '03',
    title: 'Built Around Your Competition Calendar',
    desc: 'Founded by elite rider Sofia Wugk Tofält, we schedule shoots and campaign drops around training blocks, shows, and horse welfare.',
  },
  {
    num: '04',
    title: 'Creator Representation & UGC Briefs',
    desc: 'Earn from both ambassadorships and high-converting 9:16 paid-social UGC briefs — no huge follower count needed for UGC or modeling.',
  },
];

export function ForCreatorsPage({ onOpenModal, onNavigate }: ForCreatorsPageProps) {
  const [discipline, setDiscipline] = useState<(typeof DISCIPLINES)[number]>('All');

  const filteredCreators =
    discipline === 'All'
      ? SPORTIN_CREATORS
      : SPORTIN_CREATORS.filter((c) => c.discipline === discipline);

  return (
    <div className="bg-white text-[#1c1c1c]">
      {/* Creator Portal Hero */}
      <section className="relative bg-[#111319] text-white pt-28 pb-20 md:pt-36 md:pb-24 px-[5%] rounded-b-[1.5rem] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] rounded-full bg-[#ffc5ec]/15 blur-3xl"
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
              onClick={() => onNavigate('/for-brands')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ffc5ec] hover:text-white bg-transparent border border-white/20 px-4 py-2 rounded-full cursor-pointer transition-colors"
            >
              <span>Switch to For Brands Door</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[46rem]"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffc5ec] mb-3">
              SportIN Sweden · Creator &amp; Talent Representation
            </div>
            <h1 className="text-[2.5rem] md:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-white">
              Build a lasting career as a represented rider, creator, or model.
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#cdcdcd] leading-relaxed max-w-[40rem]">
              From Skurup across Scandinavia, SportIN Sweden represents {SPORTIN_AGENCY.metrics.representedCreators} equestrian voices, UGC specialists, and horse-savvy models — handling outbound brand pitching, contract negotiation, and fair campaign compensation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal('signup-creator')}
                className="inline-flex items-center gap-2 bg-[#ffc5ec] hover:bg-[#e5a8d1] text-[#191318] font-semibold text-sm px-6 py-3.5 rounded-full border-0 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Apply to SportIN Roster</span>
              </button>
              <a
                href="#creator-roster"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white border border-white/25 px-6 py-3.5 rounded-full no-underline transition-colors"
              >
                <span>Explore Current Roster</span>
              </a>
            </div>
          </motion.div>

          {/* 4 Verified Creator Benchmarks */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-8">
            {[
              { value: SPORTIN_AGENCY.metrics.contractValueGrowth, label: 'Avg Year-1 contract value growth' },
              { value: SPORTIN_AGENCY.metrics.representedCreators, label: 'Represented riders & creators' },
              { value: SPORTIN_AGENCY.metrics.avgEngagement, label: 'Avg activated campaign ER' },
              { value: '2–3 days', label: 'Personal roster application review' },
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

      {/* Why Creators Join SportIN Sweden */}
      <section className="py-20 md:py-24 px-[5%] bg-[#f9f9fc]">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="max-w-[38rem] mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
              Creator Representation Pillars
            </div>
            <h2 className="section-title-48 text-[#1c1c1c]">
              You focus on training &amp; storytelling. We handle the business.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CREATOR_BENEFITS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-white border border-black/8 p-7 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#d391bd]">
                    {item.num}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#35445f]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1c1c1c] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm md:text-base text-[#4d4d4d] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified SportIN Sweden Real Talent Roster */}
      <section id="creator-roster" className="py-20 md:py-24 px-[5%] bg-white">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
                Represented Talent &amp; UGC Specialists
              </div>
              <h2 className="section-title-48 text-[#1c1c1c]">
                SportIN Sweden Roster
              </h2>
            </div>

            {/* Interactive Discipline Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {DISCIPLINES.map((disc) => (
                <button
                  key={disc}
                  type="button"
                  onClick={() => setDiscipline(disc)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors whitespace-nowrap ${
                    discipline === disc
                      ? 'bg-[#1c1c1c] text-white border-[#1c1c1c]'
                      : 'bg-[#f4f5fa] text-[#35445f] border-black/10 hover:bg-[#ebeeff]'
                  }`}
                >
                  {disc}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCreators.map((creator) => (
              <div
                key={creator.id}
                className="rounded-2xl bg-[#f9f9fc] border border-black/8 p-5 flex flex-col justify-between gap-4 hover:border-[#d391bd] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="w-11 h-11 rounded-full bg-[#35445f] text-white flex items-center justify-center font-semibold text-sm shrink-0">
                      {creator.initials}
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-[#1c1c1c] tabular-nums">
                        {creator.followers}
                      </div>
                      <div className="text-[11px] font-semibold text-[#d391bd] tabular-nums">
                        {creator.engagementRate} ER
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-[#1c1c1c] leading-snug">
                    {creator.name}
                  </h3>
                  <div className="text-xs text-[#35445f] font-medium mt-0.5">
                    {creator.handle} · {creator.discipline}
                  </div>
                  <p className="mt-2.5 text-xs text-[#4d4d4d] leading-relaxed">
                    {creator.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/8 space-y-2">
                  <div className="text-[11px] text-[#35445f] font-semibold">
                    Partners: <span className="text-[#1c1c1c]">{creator.featuredPartners.join(' · ')}</span>
                  </div>
                  <div className="text-[11px] text-[#4d4d4d]">
                    {creator.formats.join(' · ')}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Creator CTA */}
          <div className="mt-14 rounded-3xl bg-[#ffc5ec]/35 border border-[#d391bd]/40 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#3a0422]">
                <Trophy className="w-4 h-4" />
                <span>Open Applications · Skurup &amp; Nordic Region</span>
              </div>
              <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-[#1c1c1c]">
                Ready to join {SPORTIN_AGENCY.brandName}?
              </h3>
              <p className="mt-2 text-sm text-[#3f3840] max-w-[36rem]">
                Whether you compete in show jumping, dressage, Icelandic horse, produce 9:16 UGC, or ride as a commercial model — apply and hear directly from Sofia Wugk Tofält within 2–3 business days.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('signup-creator')}
              className="inline-flex items-center gap-2 bg-[#1c1c1c] hover:bg-[#35445f] text-white font-semibold text-sm px-7 py-3.5 rounded-full border-0 cursor-pointer transition-colors shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 text-[#ffc5ec]" />
              <span>Apply to the Agency</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
