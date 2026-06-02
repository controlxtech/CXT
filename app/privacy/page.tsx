import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Control X Tech",
  description: "How Control X Tech collects, uses, and protects your personal data.",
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

export default function PrivacyPage() {
  return (
    <div className="legal-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div className="legal-hero">
        <span className="legal-kicker">Legal</span>
        <h1 className="legal-h1">Privacy Policy</h1>
        <p className="legal-updated">Last updated: 20 May 2025</p>
      </div>

      <div className="legal-body">

        <div className="legal-section">
          <p className="legal-p">
            Control X Tech (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your
            personal information. This Privacy Policy explains what data we collect, how we use it,
            and your rights regarding that data when you visit <strong>controlxtech.com</strong> or
            contact us through any of our channels.
          </p>
          <p className="legal-p">
            By using our website or services, you agree to the collection and use of information in
            accordance with this policy.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Information We Collect</h2>
          <p className="legal-p">
            We collect information you provide directly to us, including when you:
          </p>
          <ul className="legal-list">
            <li>Fill out the contact form on our website (name, email, company, phone, message)</li>
            <li>Email or message us directly</li>
            <li>Engage us for a project or service</li>
          </ul>
          <p className="legal-p">
            We also collect non-personally identifiable information automatically through your
            browser, including IP address, browser type, pages visited, and time spent — via
            standard server logs and analytics tools.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">How We Use Your Information</h2>
          <p className="legal-p">We use the information we collect to:</p>
          <ul className="legal-list">
            <li>Respond to your enquiries and communicate about potential or active projects</li>
            <li>Deliver the services you engage us for</li>
            <li>Send project updates, invoices, and relevant communications</li>
            <li>Improve our website performance and user experience</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p className="legal-p">
            We do <strong>not</strong> sell, rent, or trade your personal information to third
            parties for marketing purposes.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Cookies</h2>
          <p className="legal-p">
            Our website may use essential cookies to support basic functionality. We do not use
            tracking or advertising cookies. If we use analytics (e.g. Google Analytics), data is
            anonymised and aggregated — no personally identifiable information is stored via
            cookies.
          </p>
          <p className="legal-p">
            You can configure your browser to refuse cookies. Some features of the site may not
            function correctly if you do so.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Third-Party Services</h2>
          <p className="legal-p">
            We may use third-party tools to operate our business, including email providers,
            project management tools, and payment processors. Each third party handles data
            according to their own privacy policies. We only share the minimum data necessary for
            the tool to function.
          </p>
          <p className="legal-p">
            Our website loads fonts from Google Fonts. Google may process your IP address when
            serving these assets. See{" "}
            <a className="legal-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google&apos;s Privacy Policy
            </a>{" "}
            for details.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Data Retention</h2>
          <p className="legal-p">
            We retain your personal data only as long as necessary to fulfill the purpose for which
            it was collected — typically the duration of a client relationship plus any legally
            required retention period. Contact form enquiries from non-clients are deleted after
            12 months.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Your Rights</h2>
          <p className="legal-p">You have the right to:</p>
          <ul className="legal-list">
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data (subject to legal obligations)</li>
            <li>Object to how we process your data</li>
            <li>Request a portable copy of your data</li>
          </ul>
          <p className="legal-p">
            To exercise any of these rights, contact us at{" "}
            <a className="legal-link" href="mailto:controlxtech44@gmail.com">
              controlxtech44@gmail.com
            </a>. We will respond within 30 days.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Security</h2>
          <p className="legal-p">
            We implement reasonable technical and organisational measures to protect your data
            against unauthorised access, loss, or disclosure. All data transmitted via our contact
            form is sent over HTTPS.
          </p>
          <p className="legal-p">
            No method of transmission over the internet is 100% secure. While we strive to
            protect your information, we cannot guarantee absolute security.
          </p>
        </div>

        <div className="legal-divider" />

        <div className="legal-section">
          <h2 className="legal-h2">Changes to This Policy</h2>
          <p className="legal-p">
            We may update this Privacy Policy from time to time. Any changes will be posted on
            this page with an updated date at the top. Continued use of our website after changes
            constitutes acceptance of the revised policy.
          </p>
        </div>

      </div>

      <div className="legal-cta">
        <p className="legal-cta-text">
          Questions about this policy? We&apos;re happy to clarify anything.
        </p>
        <Link href="/contact" className="legal-btn">Get in touch ↗</Link>
      </div>
    </div>
  );
}
