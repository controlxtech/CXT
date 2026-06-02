import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Control X Tech",
  description: "Terms governing the use of Control X Tech services and website.",
};

const STYLES = `
  .legal-page {
    background: #0B0B0D;
    color: #fff;
    font-family: var(--font-body);
    min-height: 100vh;
  }
  .legal-hero {
    padding: 160px 52px 80px;
    border-bottom: 1px solid rgba(255,255,255,0.07);
    max-width: 1200px; margin: 0 auto;
  }
  .legal-kicker {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.35);
    display: block; margin-bottom: 20px;
  }
  .legal-h1 {
    font-family: var(--font-heading);
    font-size: clamp(36px, 5vw, 72px);
    font-weight: 800; letter-spacing: -0.04em; line-height: 1;
    color: #fff; margin-bottom: 24px;
  }
  .legal-updated {
    font-size: 13px; color: rgba(255,255,255,0.35); margin-top: 8px;
  }
  .legal-body {
    max-width: 780px; margin: 0 auto;
    padding: 72px 52px 120px;
  }
  .legal-section { margin-bottom: 56px; }
  .legal-h2 {
    font-family: var(--font-heading);
    font-size: clamp(20px, 2.2vw, 28px);
    font-weight: 700; letter-spacing: -0.02em;
    color: #fff; margin-bottom: 18px;
  }
  .legal-p {
    font-size: 16px; font-weight: 300; line-height: 1.85;
    color: rgba(255,255,255,0.62); margin-bottom: 16px;
  }
  .legal-p strong { font-weight: 600; color: rgba(255,255,255,0.85); }
  .legal-list {
    margin: 16px 0 16px 24px;
    display: flex; flex-direction: column; gap: 10px;
  }
  .legal-list li {
    font-size: 16px; font-weight: 300; line-height: 1.7;
    color: rgba(255,255,255,0.58); list-style: disc;
  }
  .legal-divider {
    height: 1px; background: rgba(255,255,255,0.07); margin: 48px 0;
  }
  .legal-link {
    color: rgba(255,255,255,0.75); text-decoration: underline;
    text-underline-offset: 3px; transition: color 0.2s;
  }
  .legal-link:hover { color: #fff; }
  .legal-cta {
    padding: 56px 52px;
    border-top: 1px solid rgba(255,255,255,0.07);
    max-width: 780px; margin: 0 auto;
  }
  .legal-cta-text {
    font-size: 15px; font-weight: 300; line-height: 1.75;
    color: rgba(255,255,255,0.48); margin-bottom: 24px;
  }
  .legal-btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 36px; background: #fff; color: #000;
    border-radius: 100px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    text-decoration: none;
    transition: transform 0.28s ease, box-shadow 0.28s ease;
  }
  .legal-btn:hover { transform: translateY(-2px); box-shadow: 0 16px 48px rgba(255,255,255,0.14); }
  @media (max-width: 768px) {
    .legal-hero { padding: 130px 24px 60px; }
    .legal-body  { padding: 48px 24px 80px; }
    .legal-cta   { padding: 40px 24px; }
  }
`;

export default function TermsPage() {
  return (
    <div className="legal-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div className="legal-hero">
        <span className="legal-kicker">Legal</span>
        <h1 className="legal-h1">Terms of Service</h1>
        <p className="legal-updated">Last updated: 20 May 2025</p>
      </div>

      <div className="legal-body">

        <div className="legal-section">
          <p className="legal-p">
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Control X Tech website
            and any services provided by Control X Tech (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;us&rdquo;). By accessing our website or engaging our services, you agree to
            be bound by these Terms.
          </p>
          <p className="legal-p">
            If you do not agree with any part of these Terms, please do not use our website or
            engage our services.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Services</h2>
          <p className="legal-p">
            Control X Tech provides digital services including, but not limited to: SEO, social
            media marketing, paid advertising, web development, branding, UI/UX design, and
            workflow automation.
          </p>
          <p className="legal-p">
            The specific scope, deliverables, timeline, and pricing for any engagement are defined
            in a separate project proposal or contract agreed upon by both parties. In the event
            of a conflict between these Terms and a signed contract, the contract shall take
            precedence.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Payment Terms</h2>
          <p className="legal-p">
            All project fees are outlined in the proposal or agreement provided before work
            begins. Unless otherwise agreed:
          </p>
          <ul className="legal-list">
            <li>A deposit of 50% is required before project commencement</li>
            <li>The remaining balance is due upon project completion before final file delivery</li>
            <li>Invoices are payable within 14 days of issue</li>
            <li>Late payments may incur interest at 2% per month on the outstanding balance</li>
          </ul>
          <p className="legal-p">
            We reserve the right to pause or terminate work on a project if payments are
            significantly overdue.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Intellectual Property</h2>
          <p className="legal-p">
            Upon receipt of full payment, all final deliverables created specifically for your
            project become your property. This includes design files, source code, and written
            content we produce for you.
          </p>
          <p className="legal-p">
            We retain the right to:
          </p>
          <ul className="legal-list">
            <li>Display completed work in our portfolio, case studies, and marketing materials</li>
            <li>Retain all proprietary tools, frameworks, and processes developed independently</li>
            <li>Retain ownership of any unused concepts or drafts not included in final deliverables</li>
          </ul>
          <p className="legal-p">
            If you require a confidentiality or NDA arrangement, this must be agreed upon in
            writing before project commencement.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Client Responsibilities</h2>
          <p className="legal-p">
            To ensure timely project delivery, clients are expected to:
          </p>
          <ul className="legal-list">
            <li>Provide required materials, assets, and feedback within agreed timelines</li>
            <li>Ensure all content and materials provided do not infringe third-party rights</li>
            <li>Designate a point of contact with authority to approve deliverables</li>
            <li>Provide access to relevant accounts and platforms as needed</li>
          </ul>
          <p className="legal-p">
            Delays caused by late client feedback or missing materials may result in revised
            project timelines and/or additional charges.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Revisions and Scope</h2>
          <p className="legal-p">
            Each project proposal defines the number of revision rounds included. Revisions
            beyond the agreed scope, or requests to significantly change the project direction,
            will be treated as new work and quoted accordingly.
          </p>
          <p className="legal-p">
            We strive to interpret feedback constructively and will always communicate clearly
            if a request falls outside the agreed scope before proceeding.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Cancellation</h2>
          <p className="legal-p">
            Either party may terminate a project engagement with written notice. In the event
            of client cancellation:
          </p>
          <ul className="legal-list">
            <li>Work completed to date will be invoiced at our standard rates</li>
            <li>Any paid deposit covering completed work is non-refundable</li>
            <li>Unused portions of a deposit will be refunded within 14 days</li>
          </ul>
          <p className="legal-p">
            We reserve the right to terminate a project if a client acts in bad faith, provides
            false information, or requests work that violates applicable laws.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Limitation of Liability</h2>
          <p className="legal-p">
            Our liability to you for any claim arising from our services shall not exceed the total
            fees paid by you for the specific project to which the claim relates.
          </p>
          <p className="legal-p">
            We are not liable for <strong>indirect, incidental, or consequential damages</strong>{" "}
            including loss of revenue, loss of data, or business interruption — even if we have
            been advised of the possibility of such damages.
          </p>
          <p className="legal-p">
            We make no guarantees regarding specific business outcomes (such as search rankings,
            advertising performance, or sales conversions), as these depend on factors outside our
            direct control.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Website Use</h2>
          <p className="legal-p">
            The content on this website is provided for general informational purposes. You may
            not reproduce, republish, or distribute any part of this website without our prior
            written consent.
          </p>
          <p className="legal-p">
            We reserve the right to modify or remove any content on this website at any time
            without notice.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Governing Law</h2>
          <p className="legal-p">
            These Terms are governed by the laws of Pakistan. Any disputes arising from these Terms
            or our services shall be subject to the exclusive jurisdiction of the courts of Lahore,
            Punjab.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Changes to These Terms</h2>
          <p className="legal-p">
            We may update these Terms from time to time. Updated Terms will be posted on this
            page with a revised date. Continued use of our website or services following any
            update constitutes your acceptance of the revised Terms.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Contact</h2>
          <p className="legal-p">
            For any questions regarding these Terms, please contact us at{" "}
            <a className="legal-link" href="mailto:controlxtech44@gmail.com">
              controlxtech44@gmail.com
            </a>.
          </p>
        </div>

      </div>

      <div className="legal-cta">
        <p className="legal-cta-text">
          Have questions about working with us? Let&apos;s talk.
        </p>
        <Link href="/contact" className="legal-btn">Get in touch ↗</Link>
      </div>
    </div>
  );
}
