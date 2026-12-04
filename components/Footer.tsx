import PrivacyChoicesLink from "@/components/PrivacyChoicesLink";
import { askWa, bookWa, img, site, wa } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <p className="ftr-quote">“A good plan is one you understand before you agree to it.”<span>Dr. Sumit Anand</span></p>
          <div className="ftr-grid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img("logo-horizontal.png")} alt="Dr. Sumit Anand" width={587} height={146} className="ftr-logo" loading="lazy" />
              <address>{site.address.line1}<br />{site.address.line2}, {site.address.line3}</address>
              <p>{site.hoursText}</p>
              <p><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> · <a href={wa("Hello Dr. Sumit Anand")}>WhatsApp</a></p>
              <p className="email" data-u={site.emailUser} data-d={site.emailDomain}>{site.emailUser} [at] {site.emailDomain}</p>
            </div>
            <nav aria-label="Treatments">
              <p className="label">Knee and hip</p>
              <ul>
                <li><a href="/treatments/total-knee-replacement/">Total knee replacement</a></li>
                <li><a href="/treatments/partial-knee-replacement/">Partial knee replacement</a></li>
                <li><a href="/treatments/total-hip-replacement/">Total hip replacement</a></li>
                <li><a href="/treatments/revision-knee-replacement/">Revision surgery</a></li>
              </ul>
            </nav>
            <nav aria-label="Sports injuries">
              <p className="label">Sports injuries</p>
              <ul>
                <li><a href="/treatments/acl-reconstruction/">ACL reconstruction</a></li>
                <li><a href="/treatments/meniscus-repair/">Meniscus repair</a></li>
                <li><a href="/treatments/arthroscopy/">Arthroscopy</a></li>
                <li><a href="/treatments/sports-medicine/">Sports injury care</a></li>
              </ul>
            </nav>
            <nav aria-label="Conditions">
              <p className="label">Conditions</p>
              <ul>
                <li><a href="/conditions/knee-osteoarthritis/">Knee osteoarthritis</a></li>
                <li><a href="/conditions/hip-arthritis/">Hip arthritis</a></li>
                <li><a href="/conditions/avascular-necrosis-hip/">Avascular necrosis</a></li>
                <li><a href="/conditions/acl-tear/">ACL tear</a></li>
                <li><a href="/conditions/meniscus-tear/">Meniscus tear</a></li>
                <li><a href="/conditions/painful-joint-replacement/">Painful joint replacement</a></li>
              </ul>
            </nav>
            <nav aria-label="Patient information">
              <p className="label">Patients</p>
              <ul>
                <li><a href="/blog/">Blog: guides for patients</a></li>
                <li><a href="/answers/">Answers to common questions</a></li>
                <li><a href="/plan-your-visit/">Plan your visit</a></li>
                <li><a href="/contact/">Contact</a></li>
                <li><a href="/privacy/">Privacy Policy</a></li>
                <li><a href="/terms/">Terms of Use</a></li>
                <li><a href="/medical-disclaimer/">Medical Disclaimer</a></li>
                <li><a href="/editorial-policy/">Editorial Policy</a></li>
                <li><a href="/patient-rights/">Patient Rights</a></li>
                <li><a href="/appointments-policy/">Appointments and Cancellation</a></li>
                <li><a href="/accessibility/">Accessibility</a></li>
              </ul>
            </nav>
          </div>
          <div className="ftr-bottom">
            <p>© 2026 Dr. Sumit Anand · {site.registration}. Information on this website is for education and does not replace a consultation.</p>
            <p className="ftr-legal"><a href="/privacy/">Privacy Policy</a><span aria-hidden="true">·</span><PrivacyChoicesLink /></p>
            <p>Powered by <a href={site.credit.href} target="_blank" rel="noopener">{site.credit.label}</a></p>
          </div>
        </div>
      </footer>

      <nav className="mbar" aria-label="Quick actions">
        <a href={bookWa} target="_blank" rel="noopener" className="mb-book">Book</a>
        <a href={`tel:${site.phoneTel}`}>Call</a>
        <a href={askWa("an appointment")} target="_blank" rel="noopener">WhatsApp</a>
      </nav>
    </>
  );
}
