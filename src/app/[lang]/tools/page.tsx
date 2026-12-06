'use client';

import LocaleLink from '@/components/shared/LocaleLink';
import { useT, type TranslationKey } from '@/lib/i18n';
import { useToolsT, type ToolsKey } from '@/lib/i18n/engine/tools';

type Label = TranslationKey | { tools: ToolsKey };

interface ToolItem {
  href: string;
  nameKey: Label;
  descKey: Label;
  icon: string;
}

interface ToolCategory {
  titleKey: Label;
  tools: ToolItem[];
}

const TOOL_CATEGORIES: ToolCategory[] = [
  {
    titleKey: 'nav.birthChart',
    tools: [
      { href: '/vedic/kundli', nameKey: 'feat.kundli', descKey: 'feat.kundli.desc', icon: '☉' },
      { href: '/vedic/divisional', nameKey: 'more.divisional', descKey: 'divisional.subtitle', icon: '◎' },
      { href: '/vedic/navamsa', nameKey: 'navamsa.title', descKey: 'navamsa.subtitle', icon: '◎' },
    ],
  },
  {
    titleKey: 'nav.predictions',
    tools: [
      { href: '/vedic/dashas', nameKey: 'feat.dashas', descKey: 'feat.dashas.desc', icon: '⏳' },
      { href: '/vedic/predictions', nameKey: 'predictions.title', descKey: 'predictions.subtitle', icon: '🔮' },
      { href: '/vedic/transits', nameKey: 'feat.transits', descKey: 'feat.transits.desc', icon: '♄' },
      { href: '/vedic/sade-sati', nameKey: 'sadeSati.title', descKey: 'sadeSati.subtitle', icon: '🪐' },
    ],
  },
  {
    titleKey: 'yogas.title',
    tools: [
      { href: '/vedic/yogas', nameKey: 'feat.yogas', descKey: 'feat.yogas.desc', icon: '♃' },
      { href: '/vedic/mangal-dosha', nameKey: 'mangalDosha.title', descKey: 'mangalDosha.subtitle', icon: '♂' },
      { href: '/vedic/kaal-sarp-dosha', nameKey: 'kaalSarp.title', descKey: 'kaalSarp.subtitle', icon: '🐍' },
    ],
  },
  {
    titleKey: 'nav.matching',
    tools: [
      { href: '/vedic/compatibility', nameKey: 'feat.compatibility', descKey: 'feat.compatibility.desc', icon: '♥' },
      { href: '/vedic/nakshatra', nameKey: 'nakshatra.title', descKey: 'nakshatra.subtitle', icon: '☽' },
    ],
  },
  {
    titleKey: 'nav.daily',
    tools: [
      { href: '/vedic/panchang', nameKey: 'feat.panchang', descKey: 'feat.panchang.desc', icon: '📅' },
      { href: '/vedic/muhurta', nameKey: 'muhurta.title', descKey: 'muhurta.subtitle', icon: '🕐' },
      { href: '/vedic/choghadiya', nameKey: 'choghadiya.title', descKey: 'choghadiya.subtitle', icon: '⏱' },
      { href: '/vedic/hora', nameKey: 'hora.title', descKey: 'hora.subtitle', icon: '☉' },
    ],
  },
  {
    titleKey: 'shadbala.title',
    tools: [
      { href: '/vedic/shadbala', nameKey: 'shadbala.title', descKey: 'shadbala.subtitle', icon: '⚖' },
      { href: '/vedic/ashtakavarga', nameKey: 'ashtakavarga.title', descKey: 'ashtakavarga.subtitle', icon: '⬡' },
    ],
  },
  {
    titleKey: 'more.kp',
    tools: [
      { href: '/vedic/kp', nameKey: 'kp.title', descKey: 'kp.subtitle', icon: '⊕' },
      { href: '/vedic/jaimini', nameKey: 'jaimini.title', descKey: 'jaimini.subtitle', icon: '♈' },
      { href: '/vedic/atmakaraka', nameKey: 'atmakaraka.title', descKey: 'atmakaraka.subtitle', icon: '🔱' },
      { href: '/vedic/darakaraka', nameKey: 'darakaraka.title', descKey: 'darakaraka.subtitle', icon: '💑' },
      { href: '/vedic/karakamsha', nameKey: 'karakamsha.title', descKey: 'karakamsha.subtitle', icon: '🕉' },
      { href: '/vedic/upapada', nameKey: 'upapada.title', descKey: 'upapada.subtitle', icon: '💍' },
      { href: '/vedic/arudha-pada', nameKey: 'arudhaPada.title', descKey: 'arudhaPada.subtitle', icon: '◈' },
      { href: '/vedic/varshphal', nameKey: 'varshphal.title', descKey: 'varshphal.subtitle', icon: '📅' },
      { href: '/vedic/nadi', nameKey: 'nadi.title', descKey: 'nadi.subtitle', icon: '🌀' },
    ],
  },
  {
    titleKey: 'nav.lifeAreas',
    tools: [
      { href: '/vedic/career', nameKey: 'career.title', descKey: 'career.subtitle', icon: '💼' },
      { href: '/vedic/wealth', nameKey: 'wealth.title', descKey: 'wealth.subtitle', icon: '₹' },
      { href: '/vedic/health', nameKey: 'health.title', descKey: 'health.subtitle', icon: '❤' },
      { href: '/vedic/remedies', nameKey: 'remedies.title', descKey: 'remedies.subtitle', icon: '💎' },
      { href: '/vedic/report', nameKey: 'report.title', descKey: 'report.subtitle', icon: '📋' },
    ],
  },
  {
    titleKey: { tools: 'hub.western.title' },
    tools: [
      { href: '/tools/western/lilith', nameKey: { tools: 'hub.lilith.name' }, descKey: { tools: 'hub.lilith.desc' }, icon: '🌑' },
      { href: '/tools/western/chiron', nameKey: { tools: 'hub.chiron.name' }, descKey: { tools: 'hub.chiron.desc' }, icon: '🏥' },
      { href: '/tools/western/saturn-return', nameKey: { tools: 'hub.saturnReturn.name' }, descKey: { tools: 'hub.saturnReturn.desc' }, icon: '🪐' },
      { href: '/tools/western/north-node', nameKey: { tools: 'hub.northNode.name' }, descKey: { tools: 'hub.northNode.desc' }, icon: '☊' },
      { href: '/tools/western/synastry', nameKey: { tools: 'hub.synastry.name' }, descKey: { tools: 'hub.synastry.desc' }, icon: '💞' },
    ],
  },
  {
    titleKey: 'nav.numerology',
    tools: [
      { href: '/tools/numerology', nameKey: 'numerology.hub.title', descKey: 'numerology.hub.subtitle', icon: '🔢' },
      { href: '/tools/numerology/life-path', nameKey: 'numerology.lifePath.title', descKey: 'numerology.lifePath.subtitle', icon: '🛤' },
      { href: '/tools/numerology/destiny-number', nameKey: 'numerology.destiny.title', descKey: 'numerology.destiny.subtitle', icon: '🎯' },
      { href: '/tools/numerology/personal-year', nameKey: 'numerology.personalYear.title', descKey: 'numerology.personalYear.subtitle', icon: '📅' },
      { href: '/tools/numerology/lo-shu-grid', nameKey: 'numerology.loShu.title', descKey: 'numerology.loShu.subtitle', icon: '🐢' },
    ],
  },
  {
    titleKey: 'nav.matrix',
    tools: [
      { href: '/matrix/chart', nameKey: 'matrixChart.title', descKey: 'matrixChart.subtitle', icon: '✦' },
      { href: '/matrix/health', nameKey: 'matrixHealth.title', descKey: 'matrixHealth.subtitle', icon: '🧘' },
      { href: '/matrix/timeline', nameKey: 'matrixTimeline.title', descKey: 'matrixTimeline.subtitle', icon: '📊' },
      { href: '/matrix/compatibility', nameKey: 'matrixCompat.title', descKey: 'matrixCompat.subtitle', icon: '❤️' },
    ],
  },
];

export default function ToolsDirectoryPage() {
  const t = useT();
  const tt = useToolsT();
  const label = (key: Label) => (typeof key === 'string' ? t(key) : tt(key.tools));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-10">

      <header>
        <div className="zodiac-divider mb-4">
          <span className="text-xs text-violet-400/40">☉ ☽ ♃ ♄ ♂</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          {t('tools.title')}
        </h1>
        <p className="text-zinc-400 mt-2 max-w-2xl">
          {t('tools.subtitle')}
        </p>
      </header>

      {/* Guide box */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-display text-lg font-semibold text-zinc-200 mb-3">{t('tools.guide')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="text-zinc-400">
            <LocaleLink href="/vedic/kundli" className="text-violet-400 hover:underline">{t('tools.guide.kundli')}</LocaleLink>
          </div>
          <div className="text-zinc-400">
            <LocaleLink href="/vedic/compatibility" className="text-violet-400 hover:underline">{t('tools.guide.compat')}</LocaleLink>
          </div>
          <div className="text-zinc-400">
            <LocaleLink href="/vedic/transits" className="text-violet-400 hover:underline">{t('tools.guide.transits')}</LocaleLink>
          </div>
          <div className="text-zinc-400">
            <LocaleLink href="/vedic/panchang" className="text-violet-400 hover:underline">{t('tools.guide.timing')}</LocaleLink>
          </div>
        </div>
      </div>

      {/* Tool categories */}
      {TOOL_CATEGORIES.map(category => (
        <section key={typeof category.titleKey === 'string' ? category.titleKey : category.titleKey.tools}>
          <h2 className="section-title mb-4">{label(category.titleKey)}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.tools.map(tool => (
              <LocaleLink
                key={tool.href}
                href={tool.href}
                className="glass-card rounded-xl p-5 hover:border-violet-500/30 transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">{tool.icon}</span>
                  <div>
                    <h3 className="font-display font-semibold text-zinc-200 group-hover:text-white transition-colors">
                      {label(tool.nameKey)}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{label(tool.descKey)}</p>
                  </div>
                </div>
              </LocaleLink>
            ))}
          </div>
        </section>
      ))}

      {/* Nakshatra Guides */}
      <section>
        <h2 className="section-title mb-4">{tt('hub.nakshatras.heading')}</h2>
        <p className="text-sm text-zinc-500 mb-4">{tt('hub.nakshatras.desc')}</p>
        <LocaleLink
          href="/nakshatras"
          className="glass-card rounded-lg px-4 py-3 inline-block text-sm text-violet-400 hover:text-violet-300 hover:border-violet-500/30 transition-colors"
        >
          {tt('hub.nakshatras.cta')}
        </LocaleLink>
      </section>

      {/* Planet in House Guides */}
      <section>
        <h2 className="section-title mb-4">{tt('hub.planetHouse.heading')}</h2>
        <p className="text-sm text-zinc-500 mb-4">{tt('hub.planetHouse.desc')}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(planet => (
            <LocaleLink
              key={planet}
              href={`/astrology/${planet.toLowerCase()}-in-1st-house`}
              className="glass-card rounded-lg px-3 py-2 text-sm text-zinc-300 hover:text-white hover:border-violet-500/30 transition-colors"
            >
              🪐 {tt('hub.planetHouse.link', { p: planet })}
            </LocaleLink>
          ))}
        </div>
      </section>

      {/* SEO footer */}
      <section className="mt-12 border-t border-white/[0.04] pt-8">
        <h2 className="font-display text-lg font-semibold text-zinc-300 mb-3">{t('tools.about.heading')}</h2>
        <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
          {t('tools.about.text')}{' '}
          <LocaleLink href="/how-it-works" className="text-violet-400 hover:underline">
            {t('footer.howItWorks')} →
          </LocaleLink>
        </p>
      </section>
    </div>
  );
}
