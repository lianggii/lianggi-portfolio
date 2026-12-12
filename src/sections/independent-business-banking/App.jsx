import { useEffect, useState } from 'react';

const corners = [
  'M0 11.111c0 .491.398.889.889.889H10a2 2 0 0 0 2-2V.889A.89.89 0 0 0 11.111 0C4.975 0 0 4.975 0 11.111',
  'M0 10a2 2 0 0 0 2 2h9.111c.491 0 .889-.398.889-.889C12 4.975 7.025 0 .889 0A.89.89 0 0 0 0 .889z',
  'M0 .889C0 7.025 4.975 12 11.111 12c.491 0 .889-.398.889-.889V2a2 2 0 0 0-2-2H.889A.89.89 0 0 0 0 .889',
  'M0 11.111c0 .491.398.889.889.889C7.025 12 12 7.025 12 .889A.89.89 0 0 0 11.111 0H2a2 2 0 0 0-2 2z',
];

const copy = {
  en: {
    tickerLabel: 'Graphic design, software development, music, digital art, and Lianggi Tech',
    fields: [
      { label: 'GRAPHIC DESIGN', accent: '#c45f3e' },
      { label: 'SOFTWARE DEVELOPMENT', accent: '#667bd1' },
      { label: 'MUSIC', accent: '#4d9185' },
      { label: 'DIGITAL ART', accent: '#9b75b1' },
      { label: 'LIANGGI TECH', accent: '#63727f' },
    ],
    lineOne: 'ONE PERSON',
    lineTwo: 'FIVE',
    highlight: 'DISTINCT',
    lineThree: 'PATHS',
    subtitle: 'Four creative fields with their own spaces, alongside Lianggi Tech, a separate phone and laptop service business.',
    explore: 'Explore the paths',
    scroll: 'Scroll to explore',
  },
  id: {
    tickerLabel: 'Desain grafis, pengembangan perangkat lunak, musik, seni digital, dan Lianggi Tech',
    fields: [
      { label: 'DESAIN GRAFIS', accent: '#c45f3e' },
      { label: 'PENGEMBANGAN PERANGKAT LUNAK', accent: '#667bd1' },
      { label: 'MUSIK', accent: '#4d9185' },
      { label: 'SENI DIGITAL', accent: '#9b75b1' },
      { label: 'LIANGGI TECH', accent: '#63727f' },
    ],
    lineOne: 'SATU ORANG',
    lineTwo: 'LIMA',
    highlight: 'JALUR',
    lineThree: 'BERBEDA',
    subtitle: 'Empat bidang kreatif dengan ruang masing-masing, ditambah Lianggi Tech sebagai usaha jasa servis HP dan laptop yang terpisah.',
    explore: 'Jelajahi bidang',
    scroll: 'Gulir untuk menjelajah',
  },
};

function Star() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.765 0C12.178 6.628 17.482 11.887 24 11.998v.004c-6.52.111-11.822 5.37-12.235 11.998C11.361 17.53 6.303 12.368 0 12.02v-.037C6.303 11.634 11.363 6.47 11.765.003z" /></svg>;
}

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m17.059 9.998-5.061 5.06-5.06-5.06 1.06-1.06 4 4 4-4z" /></svg>;
}

function Ticker({ items, label }) {
  return (
    <div className="ticker" aria-label={label}>
      <div className="marquee" aria-hidden="true">
        {[0, 1].map((group) => <div className="ticker-group" key={group}>
      {items.map((item, index) => <span className="ticker-pair" key={`${group}-${index}`}><span style={{ '--path-accent': item.accent }}>{item.label}<Star /></span></span>)}
        </div>)}
      </div>
    </div>
  );
}

function PathSignature() {
  return (
    <svg className="path-signature" viewBox="0 0 320 80" aria-hidden="true">
      <path className="signature-path" pathLength="1" d="M16 16c48 0 76 24 144 24M16 64c48 0 76-24 144-24M304 16c-48 0-76 24-144 24m144 24c-48 0-76-24-144-24M160 78V42" />
      <circle className="signature-node node-one" cx="16" cy="16" r="3" />
      <circle className="signature-node node-two" cx="16" cy="64" r="3" />
      <circle className="signature-node node-three" cx="304" cy="16" r="3" />
      <circle className="signature-node node-four" cx="304" cy="64" r="3" />
      <circle className="signature-node node-five" cx="160" cy="77" r="3" />
      <circle className="signature-halo" cx="160" cy="40" r="10" />
      <circle className="signature-core" cx="160" cy="40" r="3.5" />
    </svg>
  );
}

function TitleLines({ highlight, language }) {
  const first = language === 'id' ? 'SATU ORANG' : 'ONE PERSON';
  const second = language === 'id' ? 'LIMA' : 'FIVE';
  const third = language === 'id' ? 'BERBEDA' : 'PATHS';

  return (
    <>
      <span className="line">{first}</span>
      <span className="line">{second}<strong>{highlight}</strong></span>
      <span className="line">{third}</span>
    </>
  );
}

function MobileTitleLines({ language, highlight }) {
  const first = language === 'id' ? 'SATU ORANG' : 'ONE PERSON';
  const second = language === 'id' ? 'LIMA' : 'FIVE';
  const third = language === 'id' ? 'BERBEDA' : 'PATHS';

  return (
    <>
      <span className="line">{first}</span>
      <span className="line">{second}</span>
      <span className="line"><strong>{highlight}</strong></span>
      <span className="line">{third}</span>
    </>
  );
}

export default function IndependentBusinessBanking({ lang = 'en', subtitle }) {
  const language = lang === 'id' ? 'id' : 'en';
  const text = copy[language];
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="top" className={`hero${ready ? ' ready' : ''}`} aria-labelledby="hub-hero-title">
      <div className="corners" aria-hidden="true">{corners.map((path, index) => <svg key={index} className={`corner c${index}`} viewBox="0 0 12 12"><path d={path} /></svg>)}</div>
      <div className="content">
        <Ticker items={text.fields} label={text.tickerLabel} />
        <h1 id="hub-hero-title" className="title">
      <span className="desktop title-layout"><TitleLines highlight={text.highlight} language={language} /></span>
          <span className="mobile title-layout"><MobileTitleLines highlight={text.highlight} language={language} /></span>
        </h1>
        <PathSignature />
        <p className="subtitle">{subtitle || text.subtitle}</p>
        <div className="actions">
          <a className="account" href="#paths"><span className="label-window"><span className="label-track"><span>{text.explore}</span><span aria-hidden="true">{text.explore}</span></span></span></a>
          <a className="scroll" href="#about" aria-label={text.scroll}><span className="arrow-window"><span className="arrow-track"><Arrow /><Arrow /></span></span></a>
        </div>
      </div>
    </section>
  );
}
