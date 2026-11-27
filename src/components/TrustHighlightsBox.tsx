import {Gem, MessageCircle, ShieldCheck, Star, Zap} from 'lucide-react';

const HIGHLIGHTS = [
  {
    id: 'fast',
    icon: Zap,
    iconBg: 'bg-amber-500/15 text-[#92400e]',
    title: '⚡ తక్షణ సర్వీస్:',
    desc: 'ఎల్బీనగర్ మరియు వనస్థలిపురం చుట్టుపక్కల ప్రాంతాలలో వేగవంతమైన డెలివరీ మరియు టెక్నీషియన్ సేవలు.',
  },
  {
    id: 'verified',
    icon: ShieldCheck,
    iconBg: 'bg-emerald-600/15 text-emerald-800',
    title: '🛡️ ధృవీకరించబడిన నిపుణులు:',
    desc: 'నమ్మకమైన, అనుభవజ్ఞులైన ఎలక్ట్రీషియన్లు, ప్లంబర్లు మరియు ఇతర టెక్నీషియన్లు.',
  },
  {
    id: 'pricing',
    icon: Gem,
    iconBg: 'bg-sky-600/15 text-sky-800',
    title: '💎 పారదర్శక ధరలు:',
    desc: 'దాగుడుమూతలు లేని స్పష్టమైన మరియు సరసమైన చార్జీలు.',
  },
  {
    id: 'booking',
    icon: MessageCircle,
    iconBg: 'bg-[#25D366]/20 text-[#128c7e]',
    title: '💬 సులభమైన బుకింగ్:',
    desc: 'కేవలం ఒక్క క్లిక్తో నేరుగా వాట్సాప్ (WhatsApp) ద్వారా బుక్ చేసుకునే సౌకర్యం.',
  },
] as const;

export default function TrustHighlightsBox() {
  return (
    <section
      aria-labelledby="trust-highlights-heading"
      data-testid="trust-highlights-section"
      className="border-b border-amber-200/70 bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-testid="trust-highlights-box"
          className="rounded-2xl border border-[#fde68a] bg-gradient-to-br from-[#fff3cd] to-[#ffeeba] p-6 sm:p-8 shadow-sm"
        >
          <div className="flex items-center justify-center gap-2 text-center">
            <Star size={20} className="shrink-0 fill-[#b45309] text-[#b45309]" />
            <h2
              id="trust-highlights-heading"
              className="font-display text-lg sm:text-2xl font-extrabold text-[#856404] text-balance"
            >
              ఎందుకు Sspot Courier &amp; Services ని ఎంచుకోవాలి?
            </h2>
          </div>

          <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className="flex items-start gap-3.5 border-t border-amber-900/10 pt-4 sm:border-t-0 sm:pt-0"
                >
                  <span
                    className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </span>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#333333]">
                    <strong className="font-bold text-[#1f2937]">{item.title}</strong>{' '}
                    {item.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
