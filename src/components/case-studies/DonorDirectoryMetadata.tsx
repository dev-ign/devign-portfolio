import { Fragment, useId, type CSSProperties, type ReactNode } from 'react';
import { donorDirectoryCaseStudyContent } from '../../data/donorDirectoryCaseStudy';

const visuals = {
  Role: (
    <>
      <path className="metadata-visual-connector" d="M124 43h42" />
      <circle className="metadata-visual-node" cx="145" cy="43" r="3.5" />
      <rect className="metadata-visual-panel" x="11" y="10" width="113" height="64" rx="8" />
      <path d="M11 24h113" />
      <path className="metadata-visual-dots" d="M20 17h.1m6 0h.1m6 0h.1" />
      <rect className="metadata-visual-block" x="20" y="32" width="25" height="32" rx="3" />
      <path d="M25 39h14m-14 6h9m-9 6h11" />
      <rect className="metadata-visual-accent" x="52" y="32" width="62" height="12" rx="3" />
      <rect className="metadata-visual-block" x="52" y="50" width="28" height="14" rx="3" />
      <rect className="metadata-visual-block" x="85" y="50" width="29" height="14" rx="3" />
      <rect className="metadata-visual-panel" x="166" y="23" width="63" height="60" rx="8" />
      <path className="metadata-visual-glyph" d="m191 42-8 5 8 5m14-10 8 5-8 5m-4-14-6 18" />
      <path d="M183 65h29m-23 5h17" />
    </>
  ),
  Product: (
    <>
      <rect className="metadata-visual-panel" x="36" y="9" width="136" height="69" rx="8" />
      <path d="M36 23h136m-99 0v55" />
      <path className="metadata-visual-dots" d="M46 16h.1m6 0h.1m6 0h.1" />
      <path d="M45 31h18m-18 7h12m-12 7h16" />
      <rect className="metadata-visual-accent" x="81" y="31" width="66" height="13" rx="3" />
      <rect className="metadata-visual-block" x="81" y="51" width="29" height="18" rx="3" />
      <rect className="metadata-visual-block" x="116" y="51" width="31" height="18" rx="3" />
      <path className="metadata-visual-connector" d="M172 46h17m0-10v20M73 67h8" />
      <circle className="metadata-visual-node" cx="189" cy="46" r="3" />
      <rect className="metadata-visual-panel" x="157" y="11" width="71" height="25" rx="6" />
      <rect className="metadata-visual-block" x="165" y="18" width="12" height="11" rx="2" />
      <path d="M184 21h34m-34 5h23" />
      <rect className="metadata-visual-panel" x="158" y="56" width="62" height="27" rx="6" />
      <path className="metadata-visual-glyph" d="M168 73v-4m6 4v-8m6 8V63" />
      <path d="M188 66h23m-23 6h15" />
      <rect className="metadata-visual-panel" x="11" y="53" width="62" height="29" rx="6" />
      <path className="metadata-visual-glyph" d="M20 62h13v11H20zM20 62l6.5 5 6.5-5" />
      <path d="M40 64h24m-24 6h17" />
    </>
  ),
  Scope: (
    <>
      <path className="metadata-visual-connector" d="M72 47c9 0 9-10 17-10m63 0c8 0 8 10 17 10M44 75c38 18 115 18 152 0" />
      <circle className="metadata-visual-node" cx="120" cy="88" r="2.75" />
      <rect className="metadata-visual-panel" x="13" y="25" width="59" height="51" rx="7" />
      <circle className="metadata-visual-block" cx="40" cy="46" r="10" />
      <path className="metadata-visual-glyph" d="m47 53 7 7m-17-14h6m-3-3v6" />
      <path d="M27 66h30" />
      <rect className="metadata-visual-panel" x="89" y="8" width="63" height="61" rx="7" />
      <path d="M89 21h63" />
      <path className="metadata-visual-dots" d="M97 15h.1m6 0h.1m6 0h.1" />
      <rect className="metadata-visual-accent" x="98" y="29" width="45" height="13" rx="3" />
      <rect className="metadata-visual-block" x="98" y="48" width="20" height="12" rx="3" />
      <rect className="metadata-visual-block" x="123" y="48" width="20" height="12" rx="3" />
      <rect className="metadata-visual-panel" x="169" y="25" width="58" height="51" rx="7" />
      <path className="metadata-visual-glyph" d="m191 42-7 5 7 5m13-10 7 5-7 5m-3-13-6 16" />
      <path d="M184 62h28" />
    </>
  ),
  Challenge: (
    <>
      <rect className="metadata-visual-panel" x="11" y="9" width="159" height="73" rx="8" />
      <path d="M11 25h159m-159 14h159M11 51h159M11 64h159M47 25v57m51-57v57m35-57v57" />
      <path className="metadata-visual-dots" d="M21 17h.1m6 0h.1m6 0h.1" />
      <path d="M54 17h37m13 0h18m-101 15h16m17 0h29m21 0h19m17 0h20m-139 25h16m17 0h24m26 0h19m-102 14h16m17 0h29m21 0h13m23 0h20" />
      <rect className="metadata-visual-accent" x="15" y="40" width="152" height="11" rx="2.5" />
      <path className="metadata-visual-glyph" d="m22 45 2 2 4-4m26 3h29m21 0h16m20 0h15" />
      <path className="metadata-visual-connector" d="M170 45h12" />
      <rect className="metadata-visual-panel" x="182" y="24" width="47" height="48" rx="7" />
      <path className="metadata-visual-glyph" d="M191 38h29m-29 10h29m-29 10h29" />
      <circle className="metadata-visual-node" cx="201" cy="38" r="3" />
      <circle className="metadata-visual-node" cx="211" cy="48" r="3" />
      <circle className="metadata-visual-node" cx="197" cy="58" r="3" />
    </>
  ),
  Team: (
    <>
      <path d="M65 46h17m45-10 27-13m-27 33 27 13m-27-23h57m0-23v46m-14-46h22m-22 46h22" />
      <circle className="metadata-visual-panel" cx="44" cy="46" r="21" />
      <circle className="metadata-visual-accent" cx="105" cy="46" r="24" />
      <path className="metadata-visual-glyph" d="M40 39h8v12h-8zm-3 3h14m-14 5h14m-7-11v3" />
      <path className="metadata-visual-glyph" d="m105 35 9 14-9 7-9-7 9-14zm0 0v11" />
      <circle className="metadata-visual-node" cx="105" cy="48" r="2" />
      <circle className="metadata-visual-panel" cx="166" cy="23" r="13" />
      <circle className="metadata-visual-panel" cx="205" cy="23" r="13" />
      <circle className="metadata-visual-panel" cx="166" cy="69" r="13" />
      <circle className="metadata-visual-panel" cx="205" cy="69" r="13" />
      <path className="metadata-visual-glyph" d="m164 20-3 3 3 3m4-6 3 3-3 3m35-6-3 3 3 3m4-6 3 3-3 3m-43 40-3 3 3 3m4-6 3 3-3 3m35-6-3 3 3 3m4-6 3 3-3 3" />
    </>
  ),
  Stack: (
    <>
      <rect className="metadata-visual-panel" x="15" y="10" width="156" height="59" rx="7" />
      <path d="M15 24h156" />
      <path className="metadata-visual-dots" d="M25 17h.1m6 0h.1m6 0h.1" />
      <rect className="metadata-visual-panel" x="32" y="23" width="159" height="54" rx="7" />
      <rect className="metadata-visual-block" x="41" y="33" width="35" height="10" rx="2" />
      <rect className="metadata-visual-accent" x="41" y="48" width="35" height="10" rx="2" />
      <rect className="metadata-visual-block" x="41" y="63" width="35" height="7" rx="2" />
      <rect className="metadata-visual-panel" x="86" y="34" width="138" height="50" rx="7" />
      <rect className="metadata-visual-block" x="93" y="41" width="124" height="10" rx="2" />
      <path d="M93 60h124m-124 10h124m-86-19v26m43-26v26M100 46h18m21 0h24m20 0h25" />
      <path className="metadata-visual-glyph" d="M101 55h18m20 0h22m22 0h25m-107 10h14m24 0h18m26 0h19m-101 10h18m20 0h22m22 0h25" />
    </>
  ),
} satisfies Record<typeof donorDirectoryCaseStudyContent.hero.quickFacts[number]['label'], ReactNode>;

function MetadataCard({ label, value, visual }: { label: string; value: string; visual: ReactNode }) {
  const id = useId();
  const phrases = value.split(' · ');
  const [roleTitle, roleSpecialty] = value.split(' & ');
  const artworkColors = {
    '--metadata-panel-fill': `url(#${id}-panel)`,
    '--metadata-panel-edge': `url(#${id}-edge)`,
    '--metadata-accent-fill': `url(#${id}-accent)`,
  } as CSSProperties;

  return (
    <div className="donor-directory-metadata-card" data-hero-metadata-card>
      <dt>{label}</dt>
      <dd>
        <svg
          className="donor-directory-metadata-visual"
          viewBox="0 0 240 94"
          style={artworkColors}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id={`${id}-panel`} x2="85%" y2="100%">
              <stop stopColor="#6c5388" />
              <stop offset="1" stopColor="#332344" />
            </linearGradient>
            <linearGradient id={`${id}-edge`} x2="80%" y2="100%">
              <stop stopColor="#e1c6f7" stopOpacity=".74" />
              <stop offset="1" stopColor="#aa87c6" stopOpacity=".45" />
            </linearGradient>
            <linearGradient id={`${id}-accent`} x2="80%" y2="100%">
              <stop stopColor="#bd99e1" stopOpacity=".65" />
              <stop offset="1" stopColor="#9a71c5" stopOpacity=".43" />
            </linearGradient>
          </defs>
          {visual}
        </svg>
        <span className="donor-directory-metadata-value">
          {label === 'Role' ? (
            <>{roleTitle}{' '}<span className="donor-directory-metadata-specialty">&amp; {roleSpecialty}</span></>
          ) : phrases.map((phrase, index) => {
            const hasMorePhrases = index < phrases.length - 1;
            return (
              <Fragment key={phrase}>
                <span className="donor-directory-metadata-phrase">
                  {phrase}{hasMorePhrases && ' ·'}
                </span>
                {hasMorePhrases && ' '}
              </Fragment>
            );
          })}
        </span>
      </dd>
    </div>
  );
}

export default function DonorDirectoryMetadata() {
  return (
    <dl className="donor-directory-metadata" aria-labelledby="project-details-title">
      {donorDirectoryCaseStudyContent.hero.quickFacts.map(({ label, value }) => (
        <MetadataCard key={label} label={label} value={value} visual={visuals[label]} />
      ))}
    </dl>
  );
}
