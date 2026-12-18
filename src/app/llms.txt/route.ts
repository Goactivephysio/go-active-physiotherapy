import { getConditions, getFaqs, getPractitioners, getServices, getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

/** llms.txt: a plain-text summary of the clinic for AI answer engines. */
export async function GET() {
  const [s, services, conditions, team, faqs] = await Promise.all([getSettings(), getServices(), getConditions(), getPractitioners(), getFaqs()]);
  const a = s.address;
  const hours = s.hours.map((h) => `- ${h.day}: ${h.closed ? "Closed" : `${h.open} – ${h.close}`}`).join("\n");
  const body = `# ${s.siteName}

> Physiotherapy and multidisciplinary wellness clinic in Clarkson, Mississauga, Ontario, Canada. Direct billing to many extended health insurers; no doctor's referral needed to book.

## Clinic details
- Address: ${a.line1}, ${a.city}, ${a.region} ${a.postal}, ${a.country}
- Phone: ${s.phone}
- Email: ${s.email}
- Online booking: ${s.bookingUrl}
- Areas served: Mississauga, Clarkson, Port Credit, Oakville

## Hours
${hours}

## Services
${services.map((x) => `- [${x.title}](${SITE_URL}/services/${x.slug}): ${x.short}`).join("\n")}

## Practitioners
${team.map((p) => `- [${p.name}](${SITE_URL}/our-team/${p.slug}): ${p.designation}${p.short ? ` – ${p.short}` : ""}`).join("\n")}

## Conditions treated
${conditions.map((c) => `- [${c.name}](${SITE_URL}/conditions/${c.slug})`).join("\n")}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Key pages
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)
- [Book an appointment](${SITE_URL}/booking)
- [Referrals](${SITE_URL}/referrals)
- [Blog](${SITE_URL}/blogs)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
