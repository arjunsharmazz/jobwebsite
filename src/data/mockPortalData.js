/** Demo dataset for UI — replace with API responses later. */

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const MOCK_COMPANIES = [
  { id: 'co1', name: 'Bluewave Tech', industry: 'Product', size: '200–1000', hq: 'Bengaluru', openRoles: 14 },
  { id: 'co2', name: 'Nimbus Systems', industry: 'SaaS', size: '50–200', hq: 'Pune', openRoles: 9 },
  { id: 'co3', name: 'Vertex Labs', industry: 'Enterprise', size: '1000+', hq: 'Hyderabad', openRoles: 31 },
  { id: 'co4', name: 'AsterWorks', industry: 'FinTech', size: '200–1000', hq: 'Mumbai', openRoles: 18 },
  { id: 'co5', name: 'NovaHire', industry: 'HR Tech', size: '50–200', hq: 'Remote', openRoles: 6 },
  { id: 'co6', name: 'SkyGrid Cloud', industry: 'Cloud', size: '200–1000', hq: 'Noida', openRoles: 22 },
  { id: 'co7', name: 'Orbit Analytics', industry: 'Data', size: '100–500', hq: 'Bengaluru', openRoles: 11 },
  { id: 'co8', name: 'Pinecone Retail', industry: 'E-commerce', size: '500+', hq: 'Delhi', openRoles: 27 },
  { id: 'co9', name: 'Helix Health', industry: 'HealthTech', size: '200–1000', hq: 'Chennai', openRoles: 15 },
  { id: 'co10', name: 'Copperforge Ops', industry: 'Manufacturing', size: '1000+', hq: 'Ahmedabad', openRoles: 19 },
  { id: 'co11', name: 'Lumen Education', industry: 'EdTech', size: '50–200', hq: 'Remote', openRoles: 8 },
  { id: 'co12', name: 'TideWorks Logistics', industry: 'Logistics', size: '500+', hq: 'Kolkata', openRoles: 24 },
  { id: 'co13', name: 'BrightPixel Media', industry: 'Media', size: '100–500', hq: 'Mumbai', openRoles: 10 },
  { id: 'co14', name: 'Keystone Insurance', industry: 'InsurTech', size: '200–1000', hq: 'Gurgaon', openRoles: 13 },
  { id: 'co15', name: 'Mosaic Games', industry: 'Gaming', size: '50–200', hq: 'Bengaluru', openRoles: 7 },
  { id: 'co16', name: 'Summit Energy', industry: 'Cleantech', size: '100–500', hq: 'Jaipur', openRoles: 12 },
  { id: 'co17', name: 'Harbor LegalTech', industry: 'LegalTech', size: '50–200', hq: 'Remote', openRoles: 5 },
  { id: 'co18', name: 'Northwind Foods', industry: 'Consumer', size: '1000+', hq: 'Lucknow', openRoles: 20 },
  { id: 'co19', name: 'Catalyst AI', industry: 'AI / ML', size: '200–1000', hq: 'Bengaluru', openRoles: 16 },
  { id: 'co20', name: 'Riverstone Bank', industry: 'Banking', size: '1000+', hq: 'Mumbai', openRoles: 28 },
];

const jobRows = [
  ['Frontend Engineer (React)', 'co1', 'Bengaluru', '2–5 yrs', '12–20 LPA', ['React', 'TypeScript', 'Tailwind'], true, false, 'Full-time'],
  ['Node.js Backend Developer', 'co2', 'Remote', '3–6 yrs', '14–24 LPA', ['Node', 'Express', 'MongoDB'], true, true, 'Full-time'],
  ['Data Analyst (SQL)', 'co7', 'Bengaluru', '1–3 yrs', '8–12 LPA', ['SQL', 'Python', 'BI'], false, false, 'Full-time'],
  ['Product Designer', 'co1', 'Remote', '2–4 yrs', '15–22 LPA', ['Figma', 'UX', 'Research'], true, true, 'Full-time'],
  ['DevOps Engineer', 'co6', 'Noida', '3–7 yrs', '16–26 LPA', ['AWS', 'K8s', 'CI/CD'], false, false, 'Full-time'],
  ['Android Developer (Kotlin)', 'co8', 'Delhi', '2–5 yrs', '11–18 LPA', ['Kotlin', 'Jetpack', 'REST'], true, false, 'Full-time'],
  ['ML Engineer', 'co19', 'Bengaluru', '3–6 yrs', '18–30 LPA', ['PyTorch', 'Python', 'MLOps'], true, true, 'Full-time'],
  ['QA Automation Engineer', 'co3', 'Hyderabad', '2–5 yrs', '9–15 LPA', ['Selenium', 'API', 'JS'], false, false, 'Full-time'],
  ['Sales Development Representative', 'co4', 'Mumbai', '0–2 yrs', '6–9 LPA', ['B2B', 'CRM', 'Outbound'], false, false, 'Full-time'],
  ['HR Business Partner', 'co5', 'Remote', '4–8 yrs', '14–20 LPA', ['HRBP', 'Policies', 'TA'], false, true, 'Full-time'],
  ['Security Engineer', 'co6', 'Remote', '4–8 yrs', '20–32 LPA', ['AppSec', 'Threat', 'IAM'], true, true, 'Full-time'],
  ['Full-stack Engineer', 'co2', 'Pune', '2–5 yrs', '13–21 LPA', ['React', 'Node', 'Postgres'], false, false, 'Full-time'],
  ['Customer Success Manager', 'co17', 'Remote', '3–5 yrs', '10–16 LPA', ['Onboarding', 'SaaS', 'CSAT'], false, false, 'Full-time'],
  ['Finance Analyst', 'co4', 'Mumbai', '1–3 yrs', '7–11 LPA', ['Excel', 'FP&A', 'Reporting'], false, false, 'Full-time'],
  ['Content Strategist', 'co13', 'Mumbai', '2–4 yrs', '8–13 LPA', ['SEO', 'Copy', 'Analytics'], false, false, 'Full-time'],
  ['Supply Chain Analyst', 'co12', 'Kolkata', '1–4 yrs', '7–12 LPA', ['Excel', 'Ops', 'Forecasting'], false, false, 'Full-time'],
  ['Game Programmer (Unity)', 'co15', 'Bengaluru', '2–5 yrs', '12–19 LPA', ['Unity', 'C#', 'Gameplay'], true, false, 'Full-time'],
  ['Renewable Project Engineer', 'co16', 'Jaipur', '2–6 yrs', '9–14 LPA', ['Solar', 'Design', 'Site'], false, false, 'Full-time'],
  ['iOS Engineer', 'co1', 'Bengaluru', '3–6 yrs', '16–25 LPA', ['Swift', 'UIKit', 'SwiftUI'], true, false, 'Full-time'],
  ['Technical Writer', 'co3', 'Hyderabad', '2–5 yrs', '8–12 LPA', ['Docs', 'API', 'DX'], false, false, 'Contract'],
  ['Growth Marketing Lead', 'co8', 'Delhi', '4–7 yrs', '18–28 LPA', ['Performance', 'Ads', 'Analytics'], true, false, 'Full-time'],
  ['Intern — Software', 'co19', 'Bengaluru', '0–1 yrs', '40k stipend', ['DSA', 'Web', 'Git'], false, false, 'Internship'],
  ['Clinical Data Associate', 'co9', 'Chennai', '1–3 yrs', '7–11 LPA', ['SQL', 'HIPAA', 'Docs'], false, false, 'Full-time'],
  ['Plant Operations Lead', 'co10', 'Ahmedabad', '5–9 yrs', '14–20 LPA', ['Lean', 'Six Sigma', 'ERP'], false, false, 'Full-time'],
  ['Curriculum Developer', 'co11', 'Remote', '2–4 yrs', '8–13 LPA', ['Instructional', 'LMS', 'Assessment'], false, true, 'Full-time'],
  ['Actuarial Analyst', 'co14', 'Gurgaon', '1–3 yrs', '9–14 LPA', ['Excel', 'Models', 'Reporting'], false, false, 'Full-time'],
  ['Area Sales Manager', 'co18', 'Lucknow', '3–6 yrs', '10–16 LPA', ['Distribution', 'GT', 'Trade'], false, false, 'Full-time'],
  ['Risk & Compliance Analyst', 'co20', 'Mumbai', '2–5 yrs', '11–17 LPA', ['KYC', 'AML', 'SQL'], true, false, 'Full-time'],
];

export const MOCK_JOBS = jobRows.map((row, i) => {
  const id = String(i + 1);
  const [title, companyId, location, exp, salary, tags, featured, remote, employment] = row;
  const company = MOCK_COMPANIES.find((c) => c.id === companyId);
  const slug = `${slugify(title)}-${slugify(company?.name ?? 'company')}-${id}`;
  return {
    id,
    title,
    companyId,
    company: company?.name ?? 'Company',
    location: remote ? 'Remote' : location,
    exp,
    salary,
    tags,
    featured,
    remote: !!remote,
    employment,
    slug,
    postedDaysAgo: (i % 5) + 1,
  };
});

export function getJobBySlug(slug) {
  return MOCK_JOBS.find((j) => j.slug === slug) ?? null;
}

export function getCompanyById(id) {
  return MOCK_COMPANIES.find((c) => c.id === id) ?? null;
}
