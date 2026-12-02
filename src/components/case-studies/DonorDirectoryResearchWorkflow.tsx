import React from 'react';
import { donorDirectoryCaseStudyContent as content } from '../../data/donorDirectoryCaseStudy';
import './DonorDirectoryResearchWorkflow.css';

const records = [
  { name: 'Nora Reyes', region: 'Northeast', lastGift: '$2,500', contact: 'Mar 18' },
  { name: 'Eli Chen', region: 'Northeast', lastGift: '$1,200', contact: 'Apr 04' },
  { name: 'Anika Shah', region: 'Northeast', lastGift: '$1,000', contact: 'Jan 26' },
  { name: 'Milo Brooks', region: 'Northeast', lastGift: '$750', contact: 'Feb 12' },
  { name: 'Tessa Ford', region: 'Northeast', lastGift: '$500', contact: 'Mar 05' },
];

const giving = [
  { year: '2021', percent: 24 },
  { year: '2022', percent: 36 },
  { year: '2023', percent: 28 },
  { year: '2024', percent: 64 },
  { year: '2025', percent: 100 },
];

const WorkflowWindow: React.FC<{
  variant: string;
  step: string;
  label: string;
  children: React.ReactNode;
}> = ({ variant, step, label, children }) => (
  <div className={`donor-workflow-window donor-workflow-window--${variant}`}>
    <div className="donor-workflow-window-bar"><span>{step}</span>{label}</div>
    <div className="donor-workflow-window-body" data-reveal={variant === 'directory' ? 'accent' : undefined}>
      {children}
    </div>
  </div>
);

const DonorDirectoryResearchWorkflow: React.FC = () => (
  <section
    className="donor-directory-section-block donor-directory-research-workflow"
    aria-labelledby="donor-directory-workflow-title"
  >
    <h3 id="donor-directory-workflow-title" className="donor-directory-evidence-title">
      {content.research.workflowHeading}
    </h3>
    <p className="donor-directory-evidence-copy">{content.research.workflowDescription}</p>
    <figure className="donor-workflow-figure">
      <figcaption>{content.research.workflowCaption}</figcaption>
      <div className="donor-workflow-canvas" aria-hidden="true">
        <WorkflowWindow variant="directory" step="01" label="CRM directory">
          <div className="donor-workflow-toolbar">
            <span className="donor-workflow-search">Search donors</span>
            <span className="donor-workflow-filter">Region · Northeast</span>
          </div>
          <table className="donor-workflow-table">
            <thead>
              <tr><th>Donor</th><th>Region</th><th>Last gift</th><th>Last contact</th></tr>
            </thead>
            <tbody>
              {records.map(({ name, region, lastGift, contact }) => (
                <tr key={name}><th scope="row">{name}</th><td>{region}</td><td>{lastGift}</td><td>{contact}</td></tr>
              ))}
            </tbody>
          </table>
        </WorkflowWindow>
        <WorkflowWindow variant="profile" step="02" label="Donor profile">
          <div className="donor-workflow-identity">
            <span className="donor-workflow-initials">NR</span>
            <div><strong>Nora Reyes</strong><span>Individual donor</span></div>
          </div>
          <dl className="donor-workflow-profile-data">
            <div><dt>Lifetime giving</dt><dd>$8,400</dd></div>
            <div><dt>Relationship manager</dt><dd>Sam Baker</dd></div>
          </dl>
        </WorkflowWindow>
        <WorkflowWindow variant="report" step="03" label="Giving report">
          <div className="donor-workflow-report-summary"><strong>Annual giving</strong><span>2025 · $2,500</span></div>
          <div className="donor-workflow-chart">
            {giving.map(({ year, percent }) => (
              <div key={year} className="donor-workflow-chart-year">
                <span className="donor-workflow-chart-track"><span style={{ height: `${percent}%` }} /></span>
                <span>{year}</span>
              </div>
            ))}
          </div>
        </WorkflowWindow>
        <WorkflowWindow variant="history" step="04" label="Contact history">
          <div className="donor-workflow-history-entry"><strong>Spring event follow-up</strong><span>Mar 18</span></div>
          <div className="donor-workflow-history-entry"><strong>Thank-you email</strong><span>Feb 27</span></div>
        </WorkflowWindow>
        <WorkflowWindow variant="external" step="05" label="External research">
          <div className="donor-workflow-identity">
            <span className="donor-workflow-initials">NR</span>
            <div><strong>Nora Reyes</strong><span>Program Director, Alder Arts</span></div>
          </div>
          <p className="donor-workflow-window-note">Optional background check</p>
        </WorkflowWindow>
        <WorkflowWindow variant="draft" step="06" label="Outreach draft">
          <p className="donor-workflow-window-note">Back in the CRM · Candidate selected</p>
          <p className="donor-workflow-recipient"><span>To</span> Nora Reyes</p>
          <p className="donor-workflow-message">Hi Nora, thank you for supporting the spring program.</p>
        </WorkflowWindow>
      </div>
    </figure>
  </section>
);

export default DonorDirectoryResearchWorkflow;
