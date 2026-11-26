// ─────────────────────────────────────────────────────────────────────────────
//  Who you are. Edit this file to change your name, links and headline text
//  everywhere on the site.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aman Kashyap',
  initials: 'AK',
  motto: 'dum spiro, vinco',
  mottoMeaning: 'while I breathe, I conquer',
  headline: 'Software Development Engineer building APIs, billing engines and secure platforms.',
  intro:
    'The gateway that meters an API, the billing engine that charges for it, the finance tooling that invoices it, and the security that keeps it all compliant. I build every layer. Aerospace engineer by degree (IIT Kanpur), software engineer by obsession.',
  currentRole: 'Software Development Engineer',
  company: 'Timble Technologies',
  location: 'India',
  email: 'amankashyap210806@gmail.com',
  phone: '+91 80811 89842',
  phoneHref: 'tel:+918081189842',
  whatsapp: 'https://wa.me/918081189842?text=' + encodeURIComponent('Hi Aman, I came across your portfolio.'),
  links: {
    linkedin: 'https://www.linkedin.com/in/aman-kashyap2108',
    github: 'https://github.com/Amkrit',
    githubProjects: 'https://github.com/dumspirovinco',
  },
  availability: 'Open to SDE, Backend, Platform and AI Engineering roles',
} as const;

export const stats = [
  { value: '100+', label: 'hard-coded vendor integrations replaced by a no-code builder' },
  { value: 'Dozens', label: 'of vendor APIs served daily through gateway plugins I wrote' },
  { value: '₹ Crores', label: 'billed through the GST invoicing system I built' },
  { value: '5', label: 'countries billed with zero cross-currency mixing' },
] as const;

export const education = [
  {
    school: 'Indian Institute of Technology Kanpur',
    degree: 'B.Tech, Aerospace Engineering · Minor in Philosophy',
    detail: 'CPI 7.0 / 10',
  },
  {
    school: 'R.P.M. Academy, Gorakhpur',
    degree: 'Class XII (CBSE)',
    detail: '95.8%',
  },
  {
    school: 'R.P.M. Academy, Gorakhpur',
    degree: 'Class X (CBSE)',
    detail: '94.0%',
  },
] as const;

export const achievements = [
  'Team Head, Autonomous Underwater Vehicle team (AUV-IITK), 35+ members',
  'Secretary, Cricket, Games & Sports Council, IIT Kanpur',
  'Senior Executive, PR, Techkriti\'23 (350+ member organising team)',
  'Finalist, Treasure Hunt (MnC, IITK) · 3rd in trading event (Finance & Analytics Club, IITK)',
] as const;
