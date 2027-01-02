import MobileBar from "@/components/MobileBar";
import PrivacyChoicesLink from "@/components/PrivacyChoicesLink";
import SocialLinks from "@/components/SocialLinks";
import { site, wa, pic } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <p className="ftr-quote">&quot;A good plan is one you understand before you agree to it.&quot;<span>Dr. Sumit Anand</span></p>
          <div className="ftr-grid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...pic("logo-horizontal.png")} alt="Dr. Sumit Anand" width={587} height={146} className="ftr-logo" loading="lazy" />
              <address>{site.address.line1}<br />{site.address.line2}, {site.address.line3}</address>
              <p>{site.hoursText}</p>
              <p className="ftr-contact"><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a><span aria-hidden="true">·</span><a className="ftr-wa" href={wa("Hello Dr. Sumit Anand")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg></a></p>
              <p><a href={`mailto:${site.emailUser}@${site.emailDomain}`}>{site.emailUser}@{site.emailDomain}</a></p>
              <SocialLinks />
            </div>
            <nav aria-label="Treatments">
              <p className="label">Knee and hip</p>
              <ul>
                <li><a href="/treatments/total-knee-replacement/">Total knee resurfacing</a></li>
                <li><a href="/treatments/navigation-knee-replacement/">Robot/navigation knee replacement</a></li>
                <li><a href="/treatments/partial-knee-replacement/">Partial knee replacement</a></li>
                <li><a href="/treatments/total-hip-replacement/">Total hip replacement</a></li>
                <li><a href="/treatments/total-hip-replacement/#anterior-approach">Direct anterior hip replacement</a></li>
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
                <li><a href="/athletes/">Professional athletes</a></li>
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
                <li><a href="/international-patients/">International patients</a></li>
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

      <MobileBar />
    </>
  );
}
