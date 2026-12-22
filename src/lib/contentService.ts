import { SEED_PORTFOLIO_DATA } from './content';
import type {
  AppProject,
  ContactResult,
  ContactSubmission,
  PortfolioData,
  WorkProject,
} from './types';

/**
 * Single typed content service boundary.
 * To connect a database or headless CMS later, replace the bodies of these
 * functions without changing any UI component code.
 */

export function getPortfolioDataSync(): PortfolioData {
  return SEED_PORTFOLIO_DATA;
}

export async function getPortfolioData(): Promise<PortfolioData> {
  return SEED_PORTFOLIO_DATA;
}

export function getWorkProjectBySlug(slug: string): WorkProject | undefined {
  return SEED_PORTFOLIO_DATA.projects.find((item) => item.slug === slug);
}

export function getAppProjectBySlug(slug: string): AppProject | undefined {
  return SEED_PORTFOLIO_DATA.apps.find((item) => item.slug === slug);
}

export function getAdjacentWorkProjects(slug: string): {
  prev: WorkProject | null;
  next: WorkProject | null;
} {
  const list = SEED_PORTFOLIO_DATA.projects;
  const idx = list.findIndex((item) => item.slug === slug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? list[idx - 1] : list[list.length - 1],
    next: idx < list.length - 1 ? list[idx + 1] : list[0],
  };
}

export async function submitContactMessage(
  payload: ContactSubmission
): Promise<ContactResult> {
  // Honeypot guard for automated bots
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: true, message: 'thanks! your note is on its way.' };
  }

  // Simulated async submission latency so loading/success states feel tangible
  await new Promise((resolve) => setTimeout(resolve, 550));

  if (!payload.name.trim() || !payload.email.trim() || !payload.message.trim()) {
    return { ok: false, message: 'please fill in your name, email, and message.' };
  }

  return {
    ok: true,
    message: `thanks ${payload.name.trim().toLowerCase()}! i will get back to you within a day.`,
  };
}

/**
 * Generates and downloads a clean, self-contained printable HTML resume
 * directly from the typed content layer so there are zero broken static links.
 */
export function downloadResume(data: PortfolioData = SEED_PORTFOLIO_DATA): void {
  const { profile, contact, experience, education, achievements, skills, apps } = data;

  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${esc(profile.fullName)} — Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0E1B1D; background: #FFFFFF; max-width: 780px; margin: 0 auto; padding: 48px 32px; line-height: 1.55; }
  h1 { font-size: 32px; margin: 0; letter-spacing: -0.02em; text-transform: lowercase; }
  .dot { color: #EA6A12; }
  .meta { color: #51676A; font-size: 14px; margin-top: 6px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: #0D9488; margin: 32px 0 12px; border-bottom: 1px solid #DDE5E5; padding-bottom: 6px; }
  .item { margin-bottom: 18px; }
  .row { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; flex-wrap: wrap; }
  .role { font-weight: 700; font-size: 15px; }
  .period { font-size: 13px; color: #51676A; }
  p { margin: 6px 0; font-size: 14px; }
  ul { margin: 6px 0 0 18px; padding: 0; font-size: 14px; }
  li { margin-bottom: 4px; }
  .skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; font-size: 14px; }
  @media print { body { padding: 24px 0; } }
</style>
</head>
<body>
  <header>
    <h1>${esc(profile.fullName)}<span class="dot">.</span></h1>
    <div class="meta">${esc(profile.role)} · ${esc(profile.city)}, ${esc(profile.country)} · ${esc(contact.email)} · ${esc(profile.wordmark)}.dev</div>
    <p style="margin-top:14px;">${esc(profile.resumeSummary)}</p>
  </header>

  <h2>Experience</h2>
  ${experience
    .map(
      (exp) => `
    <div class="item">
      <div class="row">
        <span class="role">${esc(exp.role)} — ${esc(exp.company)}</span>
        <span class="period">${esc(exp.period)}</span>
      </div>
      <p>${esc(exp.summary)}</p>
      <ul>${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </div>`
    )
    .join('')}

  <h2>Products & Apps</h2>
  ${apps
    .map(
      (app) => `
    <div class="item">
      <div class="row">
        <span class="role">${esc(app.title)} — ${esc(app.tagline)}</span>
        <span class="period">${esc(app.year)}</span>
      </div>
      <p>${esc(app.description)}</p>
    </div>`
    )
    .join('')}

  <h2>Skills</h2>
  <div class="skills">
    ${skills
      .map(
        (cat) => `<div><strong>${esc(cat.name)}:</strong> ${esc(cat.skills.join(', '))}</div>`
      )
      .join('')}
  </div>

  <h2>Education</h2>
  ${education
    .map(
      (edu) => `
    <div class="item">
      <div class="row">
        <span class="role">${esc(edu.degree)} — ${esc(edu.institution)}</span>
        <span class="period">${esc(edu.period)}</span>
      </div>
      <p>${esc(edu.summary)}</p>
    </div>`
    )
    .join('')}

  <h2>Achievements</h2>
  <ul>
    ${achievements
      .map(
        (a) =>
          `<li><strong>${esc(a.title)}</strong> (${esc(a.issuer)}, ${esc(a.year)}) — ${esc(a.detail)}</li>`
      )
      .join('')}
  </ul>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = profile.resumeFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
