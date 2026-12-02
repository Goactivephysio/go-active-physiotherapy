import { PageHero } from "@/components/ui";
import { getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Go Active Physiotherapy collects, uses and protects personal information submitted through this website.", path: "/privacy-policy" });

export default async function PrivacyPage() {
  const [s, page] = await Promise.all([getSettings(), getPage("privacy-policy")]);
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ name: "Privacy Policy" }]} />
      <section className="container-x max-w-3xl pb-20">
        {page?.body ? <div className="prose-ga" dangerouslySetInnerHTML={{ __html: page.body }} /> : (
          <div className="prose-ga">
            <p><em>This policy covers information submitted through this website. It should be reviewed by the clinic before launch and can be edited in the admin portal.</em></p>
            <h2>Information we collect</h2>
            <p>When you use our contact form, we collect your name, email address, phone number (optional), the service you are interested in and your message. Please do not include detailed medical information in the form.</p>
            <h2>How we use it</h2>
            <p>We use this information only to respond to your enquiry. We do not sell or rent personal information.</p>
            <h2>Appointment booking</h2>
            <p>Online appointments are booked through Jane App, a third-party platform with its own privacy policy. Health records are not stored on this website.</p>
            <h2>Cookies</h2>
            <p>This website uses only essential cookies needed for it to function, including a secure session cookie for authorised staff.</p>
            <h2>Your rights</h2>
            <p>Under Canadian privacy law (including PIPEDA and Ontario&apos;s PHIPA where applicable), you may request access to or correction of your personal information.</p>
            <h2>Contact</h2>
            <p>Questions about privacy? Contact {s.siteName} at <a href={`mailto:${s.email}`}>{s.email}</a> or {s.phone}, {s.address.line1}, {s.address.city}, {s.address.region} {s.address.postal}.</p>
          </div>
        )}
      </section>
    </>
  );
}
