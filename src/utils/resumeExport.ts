import {
  PERSONAL_INFO,
  CV_DATA,
  PROJECTS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildResumePlainText(): string {
  const lines: string[] = [];

  lines.push(PERSONAL_INFO.name.toUpperCase());
  lines.push(CV_DATA.roleLine);
  lines.push(CV_DATA.locationLine);
  lines.push(
    `${PERSONAL_INFO.email} • LinkedIn: ${PERSONAL_INFO.linkedin} • GitHub: ${PERSONAL_INFO.githubProjects} • Credly: ${PERSONAL_INFO.credly}`
  );
  lines.push('');

  lines.push('PROFESSIONAL SUMMARY');
  lines.push('-'.repeat(50));
  lines.push(CV_DATA.summary);
  lines.push('');

  lines.push('CERTIFICATIONS & TRAINING (COMPLETED)');
  lines.push('-'.repeat(50));
  for (const certLine of CV_DATA.certificationsList) {
    lines.push(`• ${certLine}`);
  }
  lines.push('');

  lines.push('TECHNICAL SKILLS');
  lines.push('-'.repeat(50));
  for (const skill of CV_DATA.technicalSkillsList) {
    lines.push(`• ${skill.label}: ${skill.detail}`);
  }
  lines.push('');

  lines.push('PROFESSIONAL EXPERIENCE');
  lines.push('-'.repeat(50));
  for (const exp of WORK_EXPERIENCE) {
    lines.push(`${exp.role} — ${exp.organization}, ${exp.location} (${exp.period})`);
    for (const bullet of exp.highlights) {
      lines.push(`  • ${bullet}`);
    }
    lines.push('');
  }

  lines.push('SELECTED SECURITY PROJECTS');
  lines.push('-'.repeat(50));
  for (const project of PROJECTS) {
    const url = project.liveUrl || project.githubUrl || '';
    lines.push(
      `• ${project.title}: ${project.whatIDid} ${project.result}${url ? ` (${url})` : ''}`
    );
  }
  lines.push('');

  lines.push('EDUCATION & PROFESSIONAL TRAINING');
  lines.push('-'.repeat(50));
  for (const edu of CV_DATA.education) {
    lines.push(`${edu.degree} (${edu.year})`);
    lines.push(`  • ${edu.institution}`);
  }

  return lines.join('\n');
}

export function downloadResumeWordDoc(): void {
  const certsHtml = CV_DATA.certificationsList
    .map((line) => {
      const parts = line.split(' — ');
      if (parts.length > 1) {
        return `<li style="margin-bottom: 2.5pt;"><strong>${escapeHtml(parts[0])}</strong> — ${escapeHtml(parts.slice(1).join(' — '))}</li>`;
      }
      return `<li style="margin-bottom: 2.5pt;">${escapeHtml(line)}</li>`;
    })
    .join('');

  const skillsHtml = CV_DATA.technicalSkillsList
    .map(
      (s) =>
        `<li style="margin-bottom: 3pt;"><strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(s.detail)}</li>`
    )
    .join('');

  const experienceHtml = WORK_EXPERIENCE.map(
    (exp) => `
      <div style="margin: 0 0 8pt 0;">
        <p style="margin: 0 0 2pt 0; font-size: 10pt;">
          <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}, ${escapeHtml(exp.location)}</strong>
          <span style="float: right; font-style: italic; color: #1f2937;">${escapeHtml(exp.period)}</span>
        </p>
        <ul style="margin: 2pt 0 0 18pt; padding: 0; font-size: 9.5pt; line-height: 1.38;">
          ${exp.highlights.map((h) => `<li style="margin-bottom: 2pt;">${escapeHtml(h)}</li>`).join('')}
        </ul>
      </div>
    `
  ).join('');

  const projectsHtml = PROJECTS.map((p) => {
    const url = p.liveUrl || p.githubUrl || '';
    const linkPart = url
      ? ` <a href="${escapeHtml(url)}" style="color: #1e3a5f; text-decoration: underline;">(${escapeHtml(url)})</a>`
      : '';
    return `<li style="margin-bottom: 3.5pt;"><strong>${escapeHtml(p.title)}:</strong> ${escapeHtml(p.whatIDid)} ${escapeHtml(p.result)}${linkPart}</li>`;
  }).join('');

  const eduHtml = CV_DATA.education
    .map(
      (edu) => `
      <div style="margin: 0 0 6pt 0;">
        <p style="margin: 0 0 2pt 0; font-size: 10pt;">
          <strong>${escapeHtml(edu.degree)}</strong>
          <span style="float: right; font-style: italic; color: #1f2937;">${escapeHtml(edu.year)}</span>
        </p>
        <ul style="margin: 0 0 0 18pt; padding: 0; font-size: 9.5pt;">
          <li>${escapeHtml(edu.institution)}</li>
        </ul>
      </div>
    `
    )
    .join('');

  const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(PERSONAL_INFO.name)} - CV</title>
  <style>
    body { font-family: Calibri, Arial, Helvetica, sans-serif; color: #1f2937; margin: 0.5in 0.6in; line-height: 1.38; font-size: 9.5pt; }
    h1 { font-size: 20pt; margin: 0 0 2pt 0; color: #1e3a5f; text-transform: uppercase; letter-spacing: 0.3pt; }
    h2 { font-size: 10pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5pt; color: #1e3a5f; border-bottom: 1.2pt solid #1e3a5f; padding-bottom: 2pt; margin: 11pt 0 6pt 0; }
    a { color: #1f2937; }
  </style>
</head>
<body>
  <div style="margin-bottom: 10pt;">
    <h1>${escapeHtml(PERSONAL_INFO.name)}</h1>
    <p style="margin: 0 0 2pt 0; font-size: 10.5pt; font-weight: bold; color: #111827;">${escapeHtml(CV_DATA.roleLine)}</p>
    <p style="margin: 0 0 2pt 0; font-size: 9.5pt; color: #374151;">${escapeHtml(CV_DATA.locationLine)}</p>
    <p style="margin: 0; font-size: 9.5pt; color: #1f2937;">
      ${escapeHtml(PERSONAL_INFO.email)} &bull;
      <a href="${escapeHtml(PERSONAL_INFO.linkedin)}">linkedin.com/in/timi-azeez36</a> &bull;
      <a href="${escapeHtml(PERSONAL_INFO.githubProjects)}">github.com/muhammedabdulazeez</a> &bull;
      <a href="${escapeHtml(PERSONAL_INFO.credly)}">Credly Verified</a>
    </p>
  </div>

  <h2>Professional Summary</h2>
  <p style="margin: 0; font-size: 9.5pt; line-height: 1.42;">${escapeHtml(CV_DATA.summary)}</p>

  <h2>Certifications &amp; Training (Completed)</h2>
  <ul style="margin: 0 0 0 18pt; padding: 0; font-size: 9.5pt; line-height: 1.38;">
    ${certsHtml}
  </ul>

  <h2>Technical Skills</h2>
  <ul style="margin: 0 0 0 18pt; padding: 0; font-size: 9.5pt; line-height: 1.38;">
    ${skillsHtml}
  </ul>

  <h2>Professional Experience</h2>
  ${experienceHtml}

  <h2>Selected Security Projects</h2>
  <ul style="margin: 0 0 0 18pt; padding: 0; font-size: 9.5pt; line-height: 1.38;">
    ${projectsHtml}
  </ul>

  <h2>Education &amp; Professional Training</h2>
  ${eduHtml}
</body>
</html>`;

  const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Muhammed_Abdulazeez_CV.doc';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadResumeTextFile(): void {
  const content = buildResumePlainText();
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Muhammed_Abdulazeez_CV_ATS.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
