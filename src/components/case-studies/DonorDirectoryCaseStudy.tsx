import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CaseStudySectionNavigation, {
  type CaseStudySectionLink,
} from './CaseStudySectionNavigation';
import DonorDirectoryMetadata from './DonorDirectoryMetadata';
import DonorDirectoryResearchWorkflow from './DonorDirectoryResearchWorkflow';
import { donorDirectoryCaseStudyContent as content } from '../../data/donorDirectoryCaseStudy';
import donorDirectoryHero from '../../assets/case-studies/donor-directory/donor-directory-hero.webp';
import donorDirectoryDesignToProduction from '../../assets/case-studies/donor-directory/donor-directory-design-to-production.webp';
import DirectoryDemo, {
  ROW_TO_DRAWER_DURATION,
  type DirectoryDemoState,
} from './donor-directory-demo/DirectoryDemo';
import { useCaseStudyScrollReveal } from '../../hooks/useCaseStudyScrollReveal';
import './DonorDirectoryCaseStudy.css';

export const donorDirectorySectionLinks: CaseStudySectionLink[] = [
  { id: 'opportunity', label: 'The problem', menuLabel: 'Problem' },
  { id: 'research', label: 'Research and discovery', menuLabel: 'Research' },
  { id: 'design-priorities', label: 'From findings to decisions', menuLabel: 'Design priorities' },
  { id: 'discovery', label: 'Discover and narrow', menuLabel: 'Search and filters' },
  { id: 'bulk-actions', label: 'From discovery to action', menuLabel: 'Bulk actions' },
  { id: 'donor-context', label: 'Inspect in context', menuLabel: 'Donor context' },
  { id: 'reusable-system', label: 'Scale and accessibility', menuLabel: 'Scale' },
  { id: 'implementation', label: 'Design to implementation', menuLabel: 'Implementation' },
  { id: 'outcome', label: 'Validation and lessons', menuLabel: 'Outcomes' },
];

const sectionClassName =
  'case-study-section donor-directory-top-level-section px-6 sm:px-10 lg:px-14 xl:px-20';

const PortfolioAsset: React.FC<{
  src: string;
  alt: string;
  assetId: string;
  aspectRatio: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  reveal?: 'visual' | 'hero-item' | 'none';
}> = ({
  src,
  alt,
  assetId,
  aspectRatio,
  width,
  height,
  className = '',
  imageClassName = '',
  objectPosition,
  priority = false,
  reveal = 'visual',
}) => (
  <figure
    data-asset-id={assetId}
    data-reveal={reveal === 'visual' ? 'visual' : undefined}
    data-reveal-hero-visual={reveal === 'hero-item' ? '' : undefined}
    className={`m-0 overflow-hidden rounded-[clamp(20px,3vw,32px)] border border-white/10 bg-[#0F0F1A] shadow-[0_28px_80px_rgba(0,0,0,0.24)] ${className}`}
    style={{ aspectRatio }}
  >
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={imageClassName || 'h-full w-full object-cover'}
      style={objectPosition ? { objectPosition } : undefined}
    />
  </figure>
);

const demoStageLabels: Record<string, string> = {
  resting: 'Resting directory',
  'row-focused': 'Row hover',
  'row-activated': 'Row selected',
  'drawer-opening': 'Drawer opening',
  'overview-settled': 'Overview',
  'giving-history': 'Giving history',
  history: 'History preview',
  'action-emphasis': 'Request First Draft',
  'drawer-closing': 'Drawer closing',
  'context-restored': 'Table context preserved',
};

const LiveDirectoryDemo: React.FC<{
  state: DirectoryDemoState;
  title: string;
  instruction: string;
  variant?: 'discovery' | 'anatomy' | 'hero' | 'bulk';
  children?: React.ReactNode;
}> = ({ state, title, instruction, variant = 'discovery', children }) => {
  const frameRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [demoKey, setDemoKey] = useState(0);
  const [stage, setStage] = useState('resting');
  const isAnimated = state === 'row-to-drawer';

  useEffect(() => {
    if (!isAnimated || !frameRef.current || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '-96px 0px -96px 0px' }
    );
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, [isAnimated]);

  const replay = useCallback(() => {
    setDemoKey((current) => current + 1);
    setStage('resting');
    setIsPaused(false);
  }, []);

  return (
    <figure
      ref={frameRef}
      className={`donor-directory-live-figure donor-directory-live-figure--${variant} m-0`}
      data-testid={`live-directory-demo-${variant}`}
    >
      <figcaption className="donor-directory-live-caption">
        <div>
          <span>{isAnimated ? 'Reconstructed interaction sequence' : 'Interactive reconstruction'}</span>
          <strong>{title}</strong>
        </div>
        <p>{instruction}</p>
        {isAnimated && (
          <div className="donor-directory-playback" role="group" aria-label="Animation controls">
            <span aria-hidden="true">{demoStageLabels[stage] ?? stage}</span>
            <button
              type="button"
              aria-label={`${isPaused ? 'Play' : 'Pause'} row-to-drawer animation`}
              onClick={() => setIsPaused((current) => !current)}
            >
              {isPaused ? 'Play' : 'Pause'}
            </button>
            <button type="button" aria-label="Replay row-to-drawer animation" onClick={replay}>Replay</button>
          </div>
        )}
      </figcaption>
      <div className="donor-directory-live-demo">
        <DirectoryDemo
          key={demoKey}
          state={state}
          autoPlay={!isAnimated || (isVisible && !isPaused)}
          onAnimationStageChange={isAnimated ? setStage : undefined}
          embedded
          presentationOnly={isAnimated}
        />
        {children}
      </div>
      {isAnimated && (
        <p className="sr-only donor-directory-playback-description">
          The complete interaction repeats every {ROW_TO_DRAWER_DURATION / 1000} seconds and pauses when it leaves the viewport.
        </p>
      )}
    </figure>
  );
};

const SectionTitle: React.FC<{
  id: string;
  heading: string;
  intro: string;
  split?: boolean;
  children?: React.ReactNode;
}> = ({ id, heading, intro, split = false, children }) => (
  <header className={`donor-directory-section-header${split ? ' donor-directory-section-header--split' : ''}`}>
    <h2 id={`${id}-title`} tabIndex={-1}>{heading}</h2>
    <div className="donor-directory-section-summary">
      <p className="donor-directory-section-intro">{intro}</p>
      {children}
    </div>
  </header>
);

const DonorDirectoryHero: React.FC = () => (
  <section
    id="hero"
    aria-labelledby="donor-directory-title"
    data-case-study-section="hero"
    className="relative px-6 pb-12 pt-[88px] sm:px-10 sm:pb-16 sm:pt-24 lg:px-14 xl:px-20"
  >
    <div data-reveal="hero" className="relative mx-auto w-full max-w-[1320px]">
      <div data-hero-copy className="mx-auto max-w-[1020px] text-center">
        <p className="m-0 font-body text-[13px] font-medium text-[#FAF2FF]">{content.hero.eyebrow}</p>
        <h1
          id="donor-directory-title"
          className="m-0 mt-3.5 font-disp text-[clamp(42px,7vw,96px)] font-extrabold leading-[0.94] tracking-[-0.04em] text-white"
        >
          {content.hero.title}
        </h1>
        <p className="mx-auto mb-0 mt-4 max-w-[860px] font-body text-[clamp(16px,1.7vw,22px)] leading-[1.55] tracking-[-0.015em] text-[#F4E9FA]">
          {content.hero.subtitle}
        </p>
      </div>

      <section aria-labelledby="project-details-title" className="mx-auto mt-6 max-w-[1080px]">
        <h2 id="project-details-title" className="sr-only">Project details</h2>
        <DonorDirectoryMetadata />
        <p className="mx-auto mb-0 mt-4 max-w-[86ch] text-center font-body text-[14px] leading-[1.55] text-[#F7E9FB]">
          {content.hero.nda}
        </p>
      </section>

      <div className="mt-6 flex w-full justify-center sm:mt-7">
        <PortfolioAsset
          src={donorDirectoryHero}
          alt="Top of a reconstructed donor directory showing navigation, search, filters, and a donor results table."
          assetId="donor-directory-hero"
          aspectRatio="16 / 10"
          width={2400}
          height={1500}
          priority
          reveal="hero-item"
          className="w-full max-w-[1320px]"
          imageClassName="block h-auto w-full object-contain"
        />
      </div>

      <CaseStudySectionNavigation sections={donorDirectorySectionLinks} tone="donor-directory" />
    </div>
  </section>
);

const OpportunitySection: React.FC = () => (
  <section
    id="opportunity"
    aria-labelledby="opportunity-title"
    data-case-study-section="opportunity"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="opportunity" heading={content.opportunity.heading} intro={content.opportunity.paragraphs[0]} split>
        <p className="donor-directory-prose">{content.opportunity.paragraphs[1]}</p>
      </SectionTitle>
      <div className="donor-directory-section-block donor-directory-framing-question">
        <span className="donor-directory-quotation-mark" aria-hidden="true" data-reveal="accent">“</span>
        <p>{content.opportunity.problem}</p>
      </div>
    </div>
  </section>
);

const ResearchSection: React.FC = () => (
  <section
    id="research"
    aria-labelledby="research-title"
    data-case-study-section="research"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="research" heading={content.research.heading} intro={content.research.initialRequest} split>
        {/* Safari can drop the implicit list role when list markers are replaced. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul className="donor-directory-reported-needs" role="list">
          {content.research.reportedNeeds.map((need) => <li key={need}>{need}</li>)}
        </ul>
      </SectionTitle>
      <section aria-labelledby="research-question-title" className="donor-directory-section-block donor-directory-research-question">
        <h3 id="research-question-title">{content.research.question}</h3>
        <div className="donor-directory-section-summary">
          <p className="donor-directory-prose">{content.research.approach}</p>
          <p className="donor-directory-prose">{content.research.participants}</p>
          <details className="donor-directory-research-questions">
            <summary>{content.research.questionsHeading}</summary>
            <p className="donor-directory-evidence-copy">{content.research.questionsContext}</p>
            <ul className="donor-directory-evidence-list">
              {content.research.questions.map((question) => <li key={question}>{question}</li>)}
            </ul>
          </details>
        </div>
      </section>
      <DonorDirectoryResearchWorkflow />
      <section
        aria-labelledby="research-insight-title"
        className="donor-directory-section-block donor-directory-research-insight"
      >
        <h3 id="research-insight-title">{content.research.shiftHeading}</h3>
        <p className="donor-directory-prose">{content.research.shift}</p>
      </section>
    </div>
  </section>
);

const DesignPrioritiesSection: React.FC = () => (
  <section
    id="design-priorities"
    aria-labelledby="design-priorities-title"
    data-case-study-section="design-priorities"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="design-priorities" heading={content.priorities.heading} intro={content.priorities.intro} />
      <div className="donor-directory-section-block donor-directory-priorities">
        {content.priorities.findings.map((finding) => (
          <article className="donor-directory-priority" key={finding.title}>
            <div className="donor-directory-priority-finding">
              <h3 className="donor-directory-evidence-title">{finding.title}</h3>
              <p className="donor-directory-evidence-copy">{finding.body}</p>
            </div>
            <div className="donor-directory-priority-response">
              <h4 className="donor-directory-evidence-title">{finding.priority}</h4>
              {'rationale' in finding && <p className="donor-directory-evidence-copy">{finding.rationale}</p>}
              <ul className="donor-directory-priority-links" aria-label="Product decisions">
                {finding.decisions.map(({ label, target }) => (
                  <li key={label}><a href={`#${target}`}>{label}</a></li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <WorkflowModel />
      <p className="donor-directory-section-block donor-directory-prose">{content.priorities.scope}</p>
    </div>
  </section>
);

const WorkflowModel: React.FC = () => (
  // Safari can drop the implicit list role when list markers are replaced.
  // eslint-disable-next-line jsx-a11y/no-redundant-roles
  <ol className="donor-directory-sequence donor-directory-workflow donor-directory-section-block" role="list" aria-label="Donor directory workflow">
    {content.experience.flow.map((step, index) => (
      <li key={step}>
        <strong>{step}</strong>
        <span>{content.experience.flowDetails[index]}</span>
      </li>
    ))}
  </ol>
);

const DiscoverySection: React.FC = () => (
  <section
    id="discovery"
    tabIndex={-1}
    aria-labelledby="discovery-title"
    data-case-study-section="discovery"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="discovery" heading={content.experience.heading} intro={content.experience.intro} />

      <div className="donor-directory-section-block donor-directory-paired-notes">
        {[content.experience.tables, content.experience.navigation].map((item) => (
          <article key={item.heading}>
            <h3 className="donor-directory-evidence-title">{item.heading}</h3>
            <p className="donor-directory-evidence-copy">{item.body}</p>
          </article>
        ))}
      </div>

      <div className="donor-directory-section-block">
        <LiveDirectoryDemo
          state="default"
          title="Find a person, then refine the results"
          instruction="Search for “Martinez,” then filter by High engagement. Watch the result count change. Clear the search and filter to try sorting and pagination."
          variant="discovery"
        />
      </div>
    </div>
  </section>
);

const DonorContextSection: React.FC = () => (
  <section
    id="donor-context"
    tabIndex={-1}
    aria-labelledby="donor-context-title"
    data-case-study-section="donor-context"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="donor-context" heading={content.experience.donorContext.heading} intro={content.experience.donorContext.body} />
      <div className="donor-directory-section-block donor-directory-paired-notes donor-directory-drawer-comparison">
        {content.experience.donorContext.comparison.map((option) => (
          <article key={option.title} className={option.chosen ? 'donor-directory-chosen-option' : undefined}>
            <h3 className="donor-directory-evidence-title">
              {option.title}
              {option.chosen && <span className="donor-directory-chosen-label">Chosen approach</span>}
            </h3>
            <p className="donor-directory-evidence-copy">{option.body}</p>
          </article>
        ))}
      </div>
      <div className="donor-directory-section-block">
        <LiveDirectoryDemo
          state="row-to-drawer"
          title="Open a donor without losing your place"
          instruction="The drawer keeps the directory ready for your return. To try the tabs, Request First Draft, and return to the same row, open a donor in either interactive directory above."
          variant="hero"
        />
      </div>

      <div className="donor-directory-section-block">
        <h3 className="donor-directory-evidence-title">{content.experience.donorContext.aiHeading}</h3>
        <p className="donor-directory-evidence-copy">{content.experience.donorContext.ai}</p>
      </div>
    </div>
  </section>
);

const BulkActionsSection: React.FC = () => (
  <section
    id="bulk-actions"
    tabIndex={-1}
    aria-labelledby="bulk-actions-title"
    data-case-study-section="bulk-actions"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="bulk-actions" heading={content.experience.bulkActions.heading} intro={content.experience.bulkActions.body}>
        <p className="donor-directory-prose">{content.experience.bulkActions.scope}</p>
      </SectionTitle>
      <div className="donor-directory-section-block">
        <LiveDirectoryDemo
          state="selected"
          title="Selection reveals bulk actions"
          instruction="Select or clear records to see bulk controls appear only when they are relevant."
          variant="bulk"
        />
      </div>
      <p className="donor-directory-section-block donor-directory-prose">{content.experience.bulkActions.consideration}</p>
    </div>
  </section>
);

const SystemsSection: React.FC = () => (
  <section
    id="reusable-system"
    aria-labelledby="reusable-system-title"
    data-case-study-section="reusable-system"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="reusable-system" heading={content.systems.heading} intro={content.systems.paragraphs[0]} split>
        <p className="donor-directory-prose">{content.systems.paragraphs[1]}</p>
      </SectionTitle>
      <div className="donor-directory-section-block donor-directory-paired-notes donor-directory-system-patterns">
        {[
          ['Search and filters', 'Clear input, active states, and a recoverable no-results view.'],
          ['Table and selection', 'Stable row identity, readable hierarchy, and contextual bulk controls.'],
          ['Donor context', 'A drawer with focused details, keyboard tabs, and focus return.'],
          ['Feedback and states', 'Loading, empty, error, and action states specified alongside the ideal path.'],
        ].map(([title, description]) => (
          <article key={title}>
            <h3 className="donor-directory-evidence-title">{title}</h3>
            <p className="donor-directory-evidence-copy">{description}</p>
          </article>
        ))}
      </div>
      <p className="donor-directory-section-block donor-directory-prose">{content.experience.states.body}</p>
    </div>
  </section>
);

const ImplementationSection: React.FC = () => (
  <section
    id="implementation"
    aria-labelledby="implementation-title"
    data-case-study-section="implementation"
    data-testid="case-study-section"
    className={sectionClassName}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="implementation" heading={content.implementation.heading} intro={content.implementation.body} />
      <div className="donor-directory-section-block donor-directory-implementation">
        <ol className="donor-directory-sequence donor-directory-specification" aria-label="Design and implementation workflow">
          {content.implementation.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <PortfolioAsset
          src={donorDirectoryDesignToProduction}
          alt="Side-by-side design specification and reconstructed React component implementation, connected by tokens, variants, composition, Material UI, and keyboard behavior."
          assetId="donor-directory-design-to-production"
          aspectRatio="16 / 10"
          width={2400}
          height={1500}
          reveal="none"
        />
        <div>
          <h3 className="donor-directory-evidence-title">Interaction details carried into QA</h3>
          <p className="donor-directory-evidence-copy">{content.quality.body}</p>
          <a className="donor-directory-image-link" href={donorDirectoryDesignToProduction} target="_blank" rel="noreferrer">
            Open the full-size implementation image <span className="sr-only">in a new tab</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

const OutcomeSection: React.FC = () => (
  <section
    id="outcome"
    aria-labelledby="outcome-title"
    data-case-study-section="outcome"
    data-testid="case-study-section"
    className={`${sectionClassName} donor-directory-impact-section`}
  >
    <div className="donor-directory-section-inner">
      <SectionTitle id="outcome" heading={content.outcome.heading} intro={content.outcome.intro} />
      <div role="group" aria-label="Reported outcomes" className="donor-directory-section-block donor-directory-outcome-signals">
        <article className="donor-directory-usage-signal">
          <h3 className="donor-directory-evidence-title">{content.outcome.usage.title}</h3>
          <p className="donor-directory-evidence-copy">{content.outcome.usage.body}</p>
        </article>
        <div className="donor-directory-outcome-feedback">
          {content.outcome.feedback.map((item) => (
            <article key={item.title}>
              <h3 className="donor-directory-evidence-title">{item.title}</h3>
              <p className="donor-directory-evidence-copy">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
      <section aria-labelledby="outcome-measurement-title" className="donor-directory-section-block donor-directory-measurement">
        <div>
          <h3 id="outcome-measurement-title" className="donor-directory-evidence-title">{content.outcome.measurementHeading}</h3>
          <p className="donor-directory-evidence-copy">{content.outcome.measurementContext}</p>
        </div>
        <ul className="donor-directory-evidence-list">
          {content.outcome.measures.map((measure) => <li key={measure}>{measure}</li>)}
        </ul>
      </section>
      <div className="donor-directory-section-block donor-directory-reflection">
        <h3 className="donor-directory-evidence-title">{content.reflection.heading}</h3>
        <p className="donor-directory-section-intro">{content.reflection.body}</p>
        <nav aria-label="Continue exploring" className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/case-studies/gravyty-template-manager" className="inline-flex min-h-11 items-center rounded-full border border-[#D4A5EF]/34 bg-[#D4A5EF]/12 px-5 py-3 font-body text-[13px] font-semibold text-[#FAF2FF] no-underline transition hover:border-[#D4A5EF]/58 hover:bg-[#D4A5EF]/18 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80">
            View the Template Manager case study ↗
          </Link>
          <Link to="/portfolio#donor-directory" className="inline-flex min-h-11 items-center rounded-full border border-white/13 bg-white/[0.055] px-5 py-3 font-body text-[13px] font-medium text-[#F4E9FA] no-underline backdrop-blur-md transition hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80">
            Back to Portfolio
          </Link>
          <Link to="/work-with-me" className="inline-flex min-h-11 items-center px-3 py-3 font-body text-[13px] font-medium text-[#EEDCF6] no-underline transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80">
            Work with DevignUX
          </Link>
        </nav>
      </div>
    </div>
  </section>
);

const DonorDirectoryCaseStudy: React.FC = () => {
  const motionRootRef = useRef<HTMLDivElement>(null);
  useCaseStudyScrollReveal(motionRootRef);

  return (
    <div ref={motionRootRef} data-case-study-motion-root="donor-directory">
      <DonorDirectoryHero />
      <OpportunitySection />
      <ResearchSection />
      <DesignPrioritiesSection />
      <DiscoverySection />
      <BulkActionsSection />
      <DonorContextSection />
      <SystemsSection />
      <ImplementationSection />
      <OutcomeSection />
    </div>
  );
};

export default DonorDirectoryCaseStudy;
