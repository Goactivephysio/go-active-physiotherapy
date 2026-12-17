// Content migrated from goactivephysiotherapy.com (Dec 2026). Items marked
// `published: false` need client confirmation before going live.
import type { ServiceDoc, ConditionDoc, PractitionerDoc, BlogDoc, FAQDoc, TestimonialDoc, Settings } from "./types";

const WP = "https://goactivephysiotherapy.com/wp-content/uploads";
const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const seedSettings: Settings = {
  siteName: "Go Active Physiotherapy",
  tagline: "Dedicated Physiotherapy Care for Your Wellness in Mississauga",
  logoUrl: "/images/logo.png",
  phone: "(289) 633-1222",
  phoneHref: "+12896331222",
  fax: "(289) 633-1002",
  email: "goactive.mississauga@gmail.com",
  whatsapp: "",
  address: { line1: "802 Southdown Rd, Unit C1", city: "Mississauga", region: "ON", postal: "L5J 2Y4", country: "CA", note: "Clarkson, near Clarkson GO Station" },
  mapsUrl: "https://maps.app.goo.gl/WF6NDfbP5oBspcxL7",
  mapEmbedQuery: "802 Southdown Rd Unit C1, Mississauga, ON L5J 2Y4",
  hours: [
    { day: "Monday", open: "10:00 am", close: "7:00 pm" },
    { day: "Tuesday", open: "10:00 am", close: "7:00 pm" },
    { day: "Wednesday", open: "10:00 am", close: "7:00 pm" },
    { day: "Thursday", open: "10:00 am", close: "7:00 pm" },
    { day: "Friday", open: "10:00 am", close: "7:00 pm" },
    { day: "Saturday", open: "10:00 am", close: "4:00 pm" },
    { day: "Sunday", open: "", close: "", closed: true },
  ],
  hoursSummary: "Mon–Fri 10am–7pm · Sat 10am–4pm",
  social: {
    facebook: "https://www.facebook.com/goactivephysiotherapyclinic",
    instagram: "https://www.instagram.com/goactive_physiotherapy/",
    linkedin: "https://www.linkedin.com/company/goactive-physiotherapy-mi",
    youtube: "",
  },
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "https://goactivephysiotherapy.janeapp.com/",
  googleReviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJzbln4hdFK4gR2bUCA0J8FGQ",
  googleWriteReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJzbln4hdFK4gR2bUCA0J8FGQ",
  googleRating: "5.0",
  showGoogleRating: true,
  hero: {
    titleLines: ["Move Better.", "Feel Better.", "Live Active."],
    text: "Personalized physiotherapy and wellness care in Mississauga, helping patients of all ages recover, restore movement, and live healthier, more active lives.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Explore Our Services",
    image: "/images/hero-desktop.webp",
  },
  about: {
    heading: "Your Local Physiotherapy Team in Mississauga",
    text: "At Go Active Physiotherapy, our dedicated team is committed to helping patients recover from injuries, manage chronic pain, and improve their overall physical well-being through personalized, evidence-based treatment in a welcoming and supportive environment.",
    image: "/images/about-clinic-illustrative.webp",
    mission: "To help every patient move with confidence through individualized, evidence-based care, education and a supportive clinic experience.",
    vision: "To be Clarkson and Mississauga's trusted, results-focused home for rehabilitation and active living.",
  },
  insurers: ["Sun Life", "Manulife", "Beneva", "TELUS AdjudiCare", "Canada Life", "Green Shield", "Blue Cross", "Desjardins"],
  seo: {
    defaultTitle: "Physiotherapy in Mississauga | Go Active Physiotherapy",
    defaultDescription: "Go Active Physiotherapy in Clarkson, Mississauga offers physiotherapy, chiropractic care, massage therapy, acupuncture, pelvic floor physiotherapy and MVA & WSIB rehabilitation. Book online.",
    ogImage: "/images/social-share.webp",
  },
};

type S = Omit<ServiceDoc, "_id">;
const svc = (o: Partial<S> & Pick<S, "slug" | "title" | "icon" | "short">, i: number): S => ({
  overview: "", involves: [], benefits: [], expect: [], conditions: [], faqs: [], image: "", featured: i < 8,
  published: true, order: i, metaTitle: "", metaDescription: "", ...o,
});

export const seedServices: S[] = [
  { slug: "physiotherapy", title: "Physiotherapy", icon: "Activity", short: "Restore movement, reduce pain and rebuild strength with hands-on care and guided exercise.",
    image: "/images/services/physiotherapy.webp",
    overview: "Our physiotherapists assess how you move, find the source of your pain and build a plan around your goals — whether that's returning to sport, getting back to work or simply moving through your day more comfortably.",
    involves: ["Detailed assessment of movement, strength and posture", "Manual therapy and joint mobilization", "Individualized therapeutic exercise and home programs", "Electrotherapy and therapeutic ultrasound", "Intramuscular stimulation (IMS)", "Shockwave therapy for persistent tendon problems"],
    benefits: ["Reduced pain and stiffness", "Improved mobility and function", "Support returning to daily activities, work or sport", "Education to help manage and prevent flare-ups"],
    expect: ["An unhurried first assessment and discussion of your goals", "A clear explanation of findings", "A personalized treatment plan reviewed as you progress"],
    conditions: ["back-pain", "neck-pain", "sciatica", "arthritis", "sports-injuries", "frozen-shoulder", "tendonitis", "whiplash-associated-disorders", "pre-post-surgical-rehab"],
    faqs: [{ q: "Do I need a doctor's referral for physiotherapy?", a: "No referral is required to book. Some extended health plans ask for one for reimbursement, so check your policy." }, { q: "How long is a physiotherapy session?", a: "Session length depends on your assessment and plan. Our team will confirm timing when you book." }] },
  { slug: "chiropractic-care", title: "Chiropractic Care", icon: "PersonStanding", short: "Spinal and joint adjustments with soft-tissue therapy to improve alignment and movement.",
    image: "/images/services/chiropractic-care.webp",
    overview: "Chiropractic care focuses on the spine, joints and nervous system. Treatment combines gentle adjustments with soft-tissue work and exercise to help you move more freely.",
    involves: ["Spinal and extremity joint adjustments", "Soft-tissue therapy", "Posture and ergonomic advice", "Corrective exercises"],
    benefits: ["Relief from back and neck discomfort", "Improved joint mobility", "Better posture awareness"],
    expect: ["History and physical assessment", "Discussion of a care plan before any adjustment", "Home advice between visits"],
    conditions: ["back-pain", "neck-pain", "sciatica", "headache-migraine", "sports-injuries", "postural-disorders-scoliosis"],
    faqs: [{ q: "Do I need a referral to see a chiropractor?", a: "No referral needed — you can book directly." }] },
  { slug: "massage-therapy", title: "Massage Therapy", icon: "Hand", short: "Therapeutic massage to relieve muscle tension, improve circulation and support recovery.",
    image: "/images/services/massage-therapy.webp",
    overview: "Registered massage therapy uses hands-on techniques tailored to your body and goals, from easing everyday tension to supporting injury recovery.",
    involves: ["Swedish massage", "Deep-tissue massage", "Sports massage", "Trigger-point therapy"],
    benefits: ["Reduced muscle tension", "Improved circulation", "Relaxation and stress relief", "Support for injury recovery"],
    expect: ["A short intake about your health and comfort", "Pressure adjusted to your preference", "Self-care tips after treatment"],
    conditions: ["muscle-spasms-strain", "back-pain", "neck-pain", "stress-related-disorders", "fibromyalgia", "headache-migraine"],
    faqs: [] },
  { slug: "acupuncture", title: "Acupuncture", icon: "Sparkles", short: "Traditional Chinese medicine needle therapy to support pain relief and overall balance.",
    image: "/images/services/acupuncture.webp",
    overview: "Acupuncture involves placing fine, sterile needles at specific points on the body. It is rooted in traditional Chinese medicine and is commonly used alongside other care for pain and wellness concerns.",
    involves: ["Health history and assessment", "Placement of fine single-use needles", "Rest period while needles are in place"],
    benefits: ["Support for pain management", "Relaxation and stress relief", "Complements physiotherapy and other treatment"],
    expect: ["Most people feel little or mild sensation", "Sessions in a calm, private room", "Guidance on how often to return"],
    conditions: ["chronic-pain", "headache-migraine", "stress-related-disorders", "digestive-complaints", "back-pain"],
    faqs: [] },
  { slug: "pelvic-floor-physiotherapy", title: "Pelvic Floor Physiotherapy", icon: "HeartPulse", short: "Assessment and treatment of pelvic floor concerns for women, men and children.",
    image: "/images/services/pelvic-floor-physiotherapy.webp",
    overview: "Pelvic floor physiotherapy assesses and treats the muscles that support the bladder, bowel and pelvic organs — including during pregnancy and postpartum, after prostate surgery, and for children.",
    involves: ["Private, consent-based assessment", "Pelvic floor muscle training", "Breathing, posture and core retraining", "Education and lifestyle strategies"],
    benefits: ["Better understanding of your pelvic health", "Improved muscle control and confidence", "Support through pregnancy and postpartum"],
    expect: ["A confidential conversation first", "Every step explained, with your consent", "A plan that fits your daily life"],
    conditions: ["pre-post-natal-pregnancy", "pre-post-surgical-rehab", "dysmenorrhea"], faqs: [] },
  { slug: "motor-vehicle-accident-rehabilitation", title: "MVA Rehabilitation", icon: "Car", short: "Coordinated rehabilitation after a car accident, including physio, massage and chiropractic.",
    image: "/images/services/mva-rehabilitation.webp",
    overview: "After a motor vehicle accident, our team coordinates physiotherapy, massage therapy, chiropractic care and supports such as braces and orthotics to help you recover.",
    involves: ["Comprehensive post-accident assessment", "Physiotherapy, massage and chiropractic care", "Braces and orthotics where appropriate", "Help with documentation for your insurer"],
    benefits: ["One clinic coordinating your care", "A plan matched to your injuries", "Support returning to daily routines"],
    expect: ["Bring your claim number and insurer details", "An assessment of all injured areas", "Regular progress reviews"],
    conditions: ["whiplash-associated-disorders", "neck-pain", "back-pain", "concussion", "sprains-strains-ligament"], faqs: [] },
  { slug: "wsib-rehabilitation", title: "WSIB Rehabilitation", icon: "HardHat", short: "Rehabilitation for workplace injuries under Ontario's WSIB system, with return-to-work planning.",
    image: "/images/services/wsib-rehabilitation.webp",
    overview: "If you were injured at work, we provide rehabilitation within Ontario's WSIB framework, with treatment and return-to-work planning centred on your recovery.",
    involves: ["Injury assessment", "Physiotherapy and exercise", "Return-to-work planning", "Communication with WSIB as required"],
    benefits: ["Structured recovery plan", "Support for a safe return to work"],
    expect: ["Bring your WSIB claim number if you have one", "Clear goals tied to your job demands"],
    conditions: ["repetitive-strain-injuries", "back-pain", "sprains-strains-ligament", "tendonitis"],
    faqs: [{ q: "Do I need a doctor's referral for WSIB rehabilitation?", a: "A doctor's referral isn't required, but your employer must report the injury to WSIB first." }] },
  { slug: "slip-fall-injury-rehabilitation", title: "Slip & Fall Injury Rehab", icon: "Footprints", short: "Physiotherapy, chiropractic, massage and bracing to recover from fall-related injuries.",
    image: "/images/services/slip-and-fall-rehab.webp",
    overview: "Falls can cause sprains, fractures, back and neck injuries. We combine physiotherapy, chiropractic care, massage therapy and bracing to support recovery.",
    involves: ["Assessment of injured areas", "Physiotherapy and chiropractic care", "Massage therapy", "Bracing when helpful"],
    benefits: ["Coordinated care in one place", "Balance and strength work to reduce re-injury risk"],
    expect: ["Assessment of pain, mobility and balance", "A progressive plan"],
    conditions: ["fractures", "sprains-strains-ligament", "back-pain", "contusions"], faqs: [] },
  { slug: "social-worker-counselling", title: "Social Worker Counselling", icon: "MessagesSquare", short: "Counselling for individuals, couples, families and youth — in person or virtual.",
    image: "/images/services/social-worker-counselling.webp",
    overview: "Counselling with registered social workers (Ontario College of Social Workers and Social Service Workers) for individuals, couples, families, youth and trauma survivors.",
    involves: ["Cognitive behavioural therapy (CBT)", "Solution-focused therapy", "Emotion-focused therapy", "Narrative therapy"],
    benefits: ["A safe, confidential space", "Practical coping strategies", "In-person or virtual sessions"],
    expect: ["An initial conversation about your needs", "Goals you set together"],
    conditions: ["stress-related-disorders", "chronic-pain"], faqs: [] },
  { slug: "custom-orthotics", title: "Custom Orthotics", icon: "Footprints", short: "Custom shoe inserts made from 3D scans or moulds for better support and comfort.",
    image: "/images/services/custom-orthotics.webp",
    overview: "Custom orthotics are made from a 3D scan or mould of your feet to support alignment and comfort.",
    involves: ["Foot and gait assessment", "3D scan or mould", "Fitting and follow-up"],
    benefits: ["Improved foot support", "May ease foot, knee, hip or back strain"],
    expect: ["Bring the shoes you wear most", "A follow-up to check fit"],
    conditions: ["plantar-fasciitis", "knee-injury", "low-back-pain"], faqs: [] },
  { slug: "braces", title: "Braces", icon: "Shield", short: "Knee, ankle, wrist, elbow and shoulder braces for support, stability and post-surgery.",
    image: "/images/services/braces.webp",
    overview: "We fit braces for the knee, ankle, wrist, elbow and shoulder to support injuries, instability and post-surgical recovery.",
    involves: ["Assessment of need", "Brace selection and fitting", "Guidance on wear and care"], benefits: ["Joint support and stability", "Confidence during activity"],
    expect: ["A fitting appointment", "Advice on when to wear your brace"], conditions: ["sprains-strains-ligament", "knee-injury", "carpal-tunnel-syndrome", "pre-post-surgical-rehab"], faqs: [] },
  { slug: "compression-stockings", title: "Compression Stockings", icon: "Waves", short: "Graduated compression for swelling, varicose veins and post-surgical recovery.",
    image: "/images/services/compression-stockings.webp",
    overview: "Graduated compression stockings can help manage varicose veins, chronic venous insufficiency, edema, post-surgical swelling and pregnancy-related swelling.",
    involves: ["Measurement and sizing", "Selection of compression level", "Fitting guidance"], benefits: ["Support for circulation", "Reduced feeling of heaviness and swelling"],
    expect: ["Measurements are best taken in the morning"], conditions: ["edema", "chronic-edema", "lymphatic-disorders"], faqs: [] },
].map((o, i) => svc(o as S, i));

const conditionNames = ["Ankle/Knee Sprain", "Arthritis", "Back Pain", "Bursitis", "Carpal Tunnel Syndrome", "Chronic Edema", "Chronic Fatigue Syndrome", "Chronic Pain", "Compression Syndromes", "Concussion", "Contractures", "Contusions", "Cramps", "Degenerative Disc Disease", "Digestive Complaints", "Disc Disorders", "Dislocations", "Dupuytren's Contracture", "Dysmenorrhea", "Edema", "Fibromyalgia", "Fibrositis and Fibrosis", "Fractures", "Frozen Shoulder", "Gout", "Headache & Migraine", "Hemiplegia", "Herniated Disc", "Iliotibial Band Syndrome", "Jaw Pain / TMJ Disorders", "Knee Injury", "Low Back Pain", "Lymphatic Disorders", "Multiple Sclerosis", "Muscle Spasms / Strain", "Muscular Dystrophy", "Musculoskeletal Disorders", "Neck Pain", "Neuralgia / Neuritis", "Osteoarthritis & Rheumatoid Arthritis", "Osteoporosis", "Palliative Care", "Paralysis", "Parkinson's Disease", "Plantar Fasciitis", "Post-Polio Syndrome", "Postural Disorders & Scoliosis", "Pre/Post-Surgical Rehab", "Pre & Post Natal Pregnancy", "Radiculopathy", "Repetitive Strain Injuries", "Respiratory Problems", "Rotator Cuff Tear", "Sciatica", "Sports Injuries", "Sprains / Strains / Ligament", "Stiff Joints", "Stress Related Disorders", "Tendonitis", "Tennis / Golfer's Elbow", "Thoracic Outlet Syndrome", "Whiplash-Associated Disorders"];

const slugOverrides: Record<string, string> = { "Headache & Migraine": "headache-migraine", "Pre/Post-Surgical Rehab": "pre-post-surgical-rehab", "Pre & Post Natal Pregnancy": "pre-post-natal-pregnancy", "Postural Disorders & Scoliosis": "postural-disorders-scoliosis", "Osteoarthritis & Rheumatoid Arthritis": "osteo-rheumatoid-arthritis" };
export const slugify = (s: string) => s.toLowerCase().replace(/'/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const featuredCond: Record<string, { img: string; icon: string; summary: string }> = {
  "back-pain": { img: "/images/conditions/back-pain.webp", icon: "PersonStanding", summary: "Acute or long-standing back pain from strain, posture, disc irritation or everyday activities." },
  "neck-pain": { img: "/images/conditions/neck-pain.webp", icon: "User", summary: "Neck pain and stiffness, including torticollis and posture-related strain." },
  "sports-injuries": { img: "/images/conditions/sports-injuries.webp", icon: "Dumbbell", summary: "Sprains, strains and overuse injuries from sport and exercise." },
  "sciatica": { img: "/images/conditions/sciatica.webp", icon: "Zap", summary: "Pain travelling from the low back into the leg, often linked to nerve irritation." },
  "arthritis": { img: "/images/conditions/arthritis.webp", icon: "Bone", summary: "Joint pain and stiffness from osteoarthritis, rheumatoid arthritis and related conditions." },
  "pre-post-surgical-rehab": { img: "/images/conditions/post-surgical-rehab.webp", icon: "Stethoscope", summary: "Preparing for surgery and rebuilding strength and mobility afterwards." },
  "frozen-shoulder": { img: "/images/conditions/frozen-shoulder.webp", icon: "Move", summary: "Progressive shoulder stiffness and pain that limits reaching and lifting." },
  "knee-injury": { img: "/images/conditions/knee-injury.webp", icon: "Footprints", summary: "Ligament, meniscus and overuse knee injuries." },
  "chronic-pain": { img: "/images/conditions/chronic-pain.webp", icon: "HeartPulse", summary: "Persistent pain lasting beyond normal healing time." },
  "whiplash-associated-disorders": { img: "/images/conditions/whiplash.webp", icon: "Car", summary: "Neck and upper-back injuries commonly following motor vehicle accidents." },
  "plantar-fasciitis": { img: "/images/conditions/plantar-fasciitis.webp", icon: "Footprints", summary: "Heel and arch pain, including flat feet (pes planus)." },
  "tendonitis": { img: "/images/conditions/tendonitis.webp", icon: "Activity", summary: "Irritation of a tendon from overuse or load changes." },
};

export const seedConditions: Omit<ConditionDoc, "_id">[] = conditionNames.map((name, i) => {
  const slug = slugOverrides[name] || slugify(name);
  const f = featuredCond[slug];
  const services = seedServices.filter((s) => s.conditions.includes(slug)).map((s) => s.slug);
  return {
    slug, name, icon: f?.icon || "Activity", image: f?.img || "", featured: !!f, published: true,
    order: f ? Object.keys(featuredCond).indexOf(slug) : 100 + i,
    summary: f?.summary || `Assessment and individualized treatment for ${name.toLowerCase()} at our Mississauga clinic.`,
    body: "",
    services: services.length ? services : ["physiotherapy"],
    metaTitle: "", metaDescription: "",
  };
});

export const seedPractitioners: Omit<PractitionerDoc, "_id">[] = [
  { slug: "chandulal-kyada", name: "Chandulal Kyada", designation: "Registered Physiotherapist", credentials: "PT", specialty: "Musculoskeletal & neurological rehabilitation",
    photo: "/images/team/chandulal-kyada.webp", short: "Registered Physiotherapist practising in Ontario since 2018, focused on musculoskeletal and neurological rehabilitation.",
    bio: "Chandulal Kyada is an experienced Registered Physiotherapist practising in Ontario, Canada. A graduate of Rajiv Gandhi University of Health Sciences, India, he has extensive clinical experience in musculoskeletal rehabilitation, neurological rehabilitation, manual therapy, post-surgical recovery, and therapeutic exercise.\n\nSince 2018, he has been practising in Ontario in various clinical and rehab settings. He is committed to providing individualized, patient-centred physiotherapy care that helps people reduce pain, restore mobility, improve physical function, and achieve a better quality of life.\n\nServices: physiotherapy assessment and treatment, which may include manual therapy and therapeutic exercise; shockwave therapy and laser therapy, when your physiotherapist recommends them.",
    services: ["physiotherapy"], bookingUrl: "", published: true, order: 0 },
  { slug: "mehrdad-sadeghi", name: "Dr. Mehrdad Sadeghi, ND", designation: "Registered Naturopathic Doctor", credentials: "ND", specialty: "Integrative & holistic naturopathic care",
    photo: "/images/team/mehrdad-sadeghi.webp", short: "Canadian-licensed Naturopathic Doctor and CCNM graduate focused on individualized, evidence-informed naturopathic care.",
    bio: "Dr. Mehrdad Sadeghi is a Canadian-licensed Naturopathic Doctor and graduate of the Canadian College of Naturopathic Medicine (CCNM). He has extensive clinical experience and a strong interest in integrative and holistic healthcare.\n\nHis approach focuses on individualized, evidence-informed naturopathic care, emphasizing disease prevention, health promotion, nutrition, lifestyle optimization, and supporting the body's natural healing processes.\n\nHe provides personalized naturopathic consultations, helping patients improve their overall health and well-being through comprehensive and integrative approaches.",
    services: [], bookingUrl: "", published: true, order: 1 },
  { slug: "chintan-patel", name: "Chintan Patel, Hom", designation: "Registered Homeopath", credentials: "BHMS, Hom", specialty: "Classical & holistic homeopathy",
    photo: "/images/team/chintan-patel.webp", short: "Registered Homeopath in Ontario offering individualized, person-centred classical homeopathy.",
    bio: "Chintan Patel is a Registered Homeopath in Ontario. He holds a Bachelor of Homeopathic Medicine and Surgery (BHMS) and spent three years as a resident at a multi-specialty hospital before running his own walk-in clinic.\n\nHis approach is classical and holistic homeopathy, with a particular interest in the Sensation Method. Consultations are individualized and person-centred, looking at physical symptoms, emotional experiences, stress patterns and overall health.\n\nAreas of interest include stress, anxiety and mental health concerns, sleep difficulties, children's health and development, skin sensitivities and allergies, digestive health, chronic pain and fatigue, and recurring health patterns such as headaches and migraines.",
    services: [], bookingUrl: "", published: true, order: 2 },
];

const blogRaw: [string, string, string, string, string, string][] = [
  ["protein-vs-carbohydrates-in-physiotherapy-what-your-body-needs-to-heal-and-perform", "Protein vs. Carbohydrates in Physiotherapy: What Your Body Needs to Heal and Perform", "2026-03-25", "Nutrition", "", "How the right balance of protein and carbohydrates supports tissue repair, energy and progress during rehabilitation."],
  ["the-shocking-truth-about-school-backpack-injuries-in-children-real-stats-5-safety-tips", "The Shocking Truth About School Backpack Injuries in Children: 5 Safety Tips", "2026-03-01", "Kids' Health", `${WP}/2026/03/School-Bag-safety.png`, "Heavy or poorly worn backpacks can strain growing backs. Five practical tips to help kids carry safely."],
  ["custom-arthritis-causes-prevention-physiotherapy-treatment", "Arthritis: Why Your Hands Hurt — and What You Can Actually Do About It", "2026-02-26", "Arthritis", `${WP}/2026/02/Arthritis.png`, "Understanding hand arthritis and the practical steps that can help you keep using your hands comfortably."],
  ["joint-stiffness-4-proven-reasons", "Joint Stiffness in Mississauga: 4 Reasons Cold Weather Makes It Worse", "2026-01-26", "Seasonal Care", `${WP}/2026/01/Joint-pain.png`, "Why joints often feel stiffer in winter, and how physiotherapy can help you stay mobile through the cold months."],
  ["physiotherapy-types", "Which Physiotherapy Do You Need? The 3 Most Effective Types Explained", "2026-01-20", "Physiotherapy", `${WP}/2026/01/Types-Of-Physiotherapy.png`, "A simple guide to common types of physiotherapy and how to know which one fits your needs."],
  ["living-well-arthritis-guide", "Is It Just Age or Arthritis? 5 Signs to Watch For", "2026-01-17", "Arthritis", `${WP}/2026/01/Arthritis.jpg`, "Five signs that joint aches may be more than everyday wear and tear — and when to get assessed."],
  ["winter-care-tips-for-safe-snow-shovelling-physiotherapy-advice", "How to Shovel Snow Without Back Pain: 4 Physiotherapy Tips for Winter", "2025-11-15", "Seasonal Care", `${WP}/2025/11/Person-shoveling-snow-outdoors-winter-scaled-1-678x381-1.jpeg`, "Warm muscles = fewer injuries! Four physiotherapy tips for safer snow shovelling."],
  ["3-ways-physiotherapy-supports-chronic-arthritis-management", "3 Ways Physiotherapy Supports Chronic Arthritis Management", "2025-10-17", "Arthritis", `${WP}/2025/10/Chronic-Arthritis.webp`, "Chronic arthritis affects millions of Canadians, making daily activities like walking, bending, or lifting challenging."],
  ["8-ways-massage-therapy-in-mississauga-assists-people-with-poor-posture-issues", "8 Ways Massage Therapy Assists People with Poor Posture Issues", "2025-09-08", "Massage Therapy", `${WP}/2025/09/massage-therapy-in-mississauga-poor-posture.webp`, "Desk work and phone use strain the neck, shoulders and low back. Here's how massage therapy can help."],
  ["5-lifestyle-changes-chiropractors-in-mississauga-suggest-for-recovery", "5 Lifestyle Changes Chiropractors Suggest for Recovery", "2025-09-05", "Chiropractic", `${WP}/2025/09/chiropractic-mississauga-lifestyle-recovery.webp`, "Recovery involves more than occasional treatments — five everyday habits that support your progress."],
  ["5-stretching-routines-commonly-used-in-physiotherapy-in-mississauga", "5 Stretching Routines Commonly Used in Physiotherapy", "2025-08-05", "Exercise", `${WP}/2025/08/Stretching-Routines.jpg`, "Stretching is a key part of movement retraining. Five routines physiotherapists commonly use."],
  ["6-common-misunderstandings-about-ohip-and-physiotherapy-in-mississauga", "6 Common Misunderstandings About OHIP and Physiotherapy", "2025-07-02", "Insurance", `${WP}/2025/07/OHIP-coverage-for-physiotherapy.jpg`, "Clearing up confusion about what OHIP does and doesn't cover for physiotherapy in Ontario."],
];

export const seedBlogs: Omit<BlogDoc, "_id">[] = blogRaw.map(([slug, title, date, category, image, excerpt], i) => ({
  slug, title, category, image, excerpt, publishedAt: date, author: "Go Active Physiotherapy",
  content: `<p>${excerpt}</p><p><em>Full article migrated from the previous website — edit in the admin portal to complete the content.</em></p>`,
  published: true, featured: i < 4, metaTitle: "", metaDescription: "",
}));

export const seedFaqs: Omit<FAQDoc, "_id">[] = [
  { q: "Do I need a referral for physiotherapy?", a: "No — you can book directly without a doctor's referral. Some extended health insurance plans require a referral for reimbursement, so please check with your provider.", category: "General", published: true, order: 0 },
  { q: "How do I book an appointment?", a: "Book online any time through our secure Jane App booking page, or call us at (289) 633-1222 during clinic hours.", category: "Booking", published: true, order: 1 },
  { q: "Do you offer direct billing to insurance?", a: "Yes. We direct bill many extended health insurers, including Sun Life, Manulife, Beneva and TELUS AdjudiCare. Contact us to confirm your specific plan.", category: "Insurance", published: true, order: 2 },
  { q: "Do you treat workplace (WSIB) injuries?", a: "Yes. We provide WSIB rehabilitation. A doctor's referral isn't required, but your employer must report the injury to WSIB first.", category: "General", published: true, order: 3 },
  { q: "Do you treat motor vehicle accident injuries?", a: "Yes. Our MVA rehabilitation program coordinates physiotherapy, massage therapy, chiropractic care and supports such as braces and orthotics.", category: "General", published: true, order: 4 },
  { q: "What conditions do you treat?", a: "We treat a wide range of musculoskeletal and movement-related conditions — from back and neck pain, sports injuries and arthritis to post-surgical rehabilitation and pelvic floor concerns. See our Conditions page for the full list.", category: "General", published: true, order: 5 },
  { q: "What are your hours?", a: "Monday to Friday 10:00 am – 7:00 pm, and Saturday 10:00 am – 4:00 pm. We're closed on Sundays.", category: "Booking", published: true, order: 6 },
  // Pending client confirmation — hidden until published in admin.
  { q: "What should I bring to my first appointment?", a: "[Client to confirm] e.g. insurance details, photo ID, comfortable clothing, and any relevant reports.", category: "Booking", published: false, order: 7 },
  { q: "How long does a physiotherapy session take?", a: "[Client to confirm session lengths for initial assessments and follow-ups.]", category: "Booking", published: false, order: 8 },
];

// Verbatim short excerpts from public Google reviews on the existing website.
export const seedTestimonials: Omit<TestimonialDoc, "_id">[] = [
  { name: "shaikh S.", text: "Absolutely outstanding physiotherapist!", rating: 5, source: "Google", date: "2025-10-18", published: true, order: 0 },
  { name: "ElHosseiny E.", text: "Place is amazing and stuff are so kind and professional", rating: 5, source: "Google", date: "2025-08-29", published: true, order: 1 },
  { name: "Rasha A.", text: "Very professional therapists! Highly recommend", rating: 5, source: "Google", date: "2025-07-17", published: true, order: 2 },
  { name: "Uzma S.", text: "It was absolutely perfect. Very good service relaxed and calm.", rating: 5, source: "Google", date: "2025-10-18", published: true, order: 3 },
  { name: "Sonal R.", text: "Very good experience with Dr and staff.", rating: 5, source: "Google", date: "2025-07-19", published: true, order: 4 },
];
