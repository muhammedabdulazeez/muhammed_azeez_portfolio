import {
  PERSONAL_INFO,
  CV_DATA,
  PROJECTS,
  CERTIFICATES,
  SKILL_GROUPS,
  TEACHING_TOPICS,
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

  lines.push(PERSONAL_INFO.fullName.toUpperCase());
  lines.push(PERSONAL_INFO.role);
  lines.push(
    `${PERSONAL_INFO.location} | ${PERSONAL_INFO.email} | GitHub: ${PERSONAL_INFO.githubProjects} | LinkedIn: ${PERSONAL_INFO.linkedin} | Credly: ${PERSONAL_INFO.credly}`
  );
  lines.push('');

  lines.push('PROFESSIONAL SUMMARY');
  lines.push('-'.repeat(40));
  lines.push(CV_DATA.summary);
  lines.push('');

  lines.push('TECHNICAL SKILLS & SECURITY WORKFLOW');
  lines.push('-'.repeat(40));
  for (const group of SKILL_GROUPS) {
    lines.push(`${group.title}: ${group.tools.join(', ')}`);
    lines.push(`  Application: ${group.howIUseIt}`);
  }
  lines.push('');

  lines.push('HANDS-ON SECURITY ENGINEERING PROJECTS');
  lines.push('-'.repeat(40));
  for (const project of PROJECTS) {
    lines.push(`${project.title} (${project.categoryLabel}, ${project.date})`);
    if (project.liveUrl) lines.push(`Live Lab: ${project.liveUrl}`);
    if (project.githubUrl) lines.push(`Repository: ${project.githubUrl}`);
    lines.push(`* Problem: ${project.problem}`);
    lines.push(`* Action: ${project.whatIDid}`);
    lines.push(`* Result: ${project.result}`);
    lines.push(`* Stack: ${project.toolsUsed.join(', ')}`);
    lines.push('');
  }

  lines.push('VERIFIED CERTIFICATIONS & CREDENTIALS');
  lines.push('-'.repeat(40));
  for (const cert of CERTIFICATES) {
    const idPart = cert.credentialId ? ` [${cert.credentialId}]` : '';
    lines.push(`* ${cert.title} — ${cert.issuer} (${cert.date})${idPart}`);
    lines.push(`  Verify: ${cert.verifyUrl}`);
  }
  lines.push('');

  lines.push('CYBERSECURITY INSTRUCTION & TECHNICAL WRITING');
  lines.push('-'.repeat(40));
  for (const topic of TEACHING_TOPICS) {
    lines.push(`* Instructor / Mentor Topic: ${topic}`);
  }
  lines.push(`* Technical Write-ups: ${PERSONAL_INFO.medium}`);
  lines.push(`* Practical Labs: ${PERSONAL_INFO.tryhackme}`);
  lines.push('');

  lines.push('EDUCATION & SPECIALIZED TRAINING');
  lines.push('-'.repeat(40));
  for (const edu of CV_DATA.education) {
    lines.push(`* ${edu.degree} — ${edu.institution} (${edu.year})`);
  }

  return lines.join('\n');
}

export function downloadResumeWordDoc(): void {
  const skillsHtml = SKILL_GROUPS.map(
    (g) => `
      <p style="margin: 0 0 6pt 0; font-size: 10pt; line-height: 1.4;">
        <strong>${escapeHtml(g.title)}:</strong> ${escapeHtml(g.tools.join(', '))}<br/>
        <span style="color: #3f3f46;">${escapeHtml(g.howIUseIt)}</span>
      </p>
    `
  ).join('');

  const projectsHtml = PROJECTS.map(
    (p) => {
      const linkUrl = p.liveUrl || p.githubUrl || '';
      return `
      <div style="margin: 0 0 10pt 0;">
        <p style="margin: 0 0 2pt 0; font-size: 10.5pt;">
          <strong>${escapeHtml(p.title)}</strong>
          <span style="float: right; color: #52525b; font-size: 9.5pt;">${escapeHtml(p.date)}</span>
        </p>
        <p style="margin: 0 0 3pt 0; font-size: 9pt; color: #dc2626;">
          ${escapeHtml(p.categoryLabel)}${linkUrl ? ` | <a href="${escapeHtml(linkUrl)}" style="color: #dc2626; text-decoration: none;">${escapeHtml(linkUrl)}</a>` : ''}
        </p>
        <ul style="margin: 2pt 0 0 16pt; padding: 0; font-size: 9.5pt; line-height: 1.4;">
          <li style="margin-bottom: 2pt;"><strong>Challenge:</strong> ${escapeHtml(p.problem)}</li>
          <li style="margin-bottom: 2pt;"><strong>Implementation:</strong> ${escapeHtml(p.whatIDid)}</li>
          <li><strong>Verified Outcome:</strong> ${escapeHtml(p.result)} <em>(${escapeHtml(p.toolsUsed.join(', '))})</em></li>
        </ul>
      </div>
    `;
    }
  ).join('');

  const certsHtml = CERTIFICATES.map(
    (c) => `
      <li style="margin-bottom: 3pt;">
        <strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.date)})${c.credentialId ? ` · <em>${escapeHtml(c.credentialId)}</em>` : ''}
      </li>
    `
  ).join('');

  const teachingHtml = TEACHING_TOPICS.map(
    (t) => `<li style="margin-bottom: 2pt;">${escapeHtml(t)}</li>`
  ).join('');

  const eduHtml = CV_DATA.education.map(
    (e) => `
      <p style="margin: 0 0 4pt 0; font-size: 10pt;">
        <strong>${escapeHtml(e.degree)}</strong> — ${escapeHtml(e.institution)}
        <span style="float: right; color: #52525b;">${escapeHtml(e.year)}</span>
      </p>
    `
  ).join('');

  const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(PERSONAL_INFO.fullName)} - Resume</title>
  <style>
    body { font-family: Calibri, Arial, Helvetica, sans-serif; color: #09090b; margin: 0.55in 0.6in; line-height: 1.38; }
    h1 { font-size: 20pt; margin: 0 0 2pt 0; color: #09090b; }
    h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.8pt; color: #dc2626; border-bottom: 1.5pt solid #09090b; padding-bottom: 2pt; margin: 12pt 0 6pt 0; }
    a { color: #09090b; }
  </style>
</head>
<body>
  <div style="border-bottom: 2pt solid #dc2626; padding-bottom: 8pt; margin-bottom: 10pt;">
    <h1>${escapeHtml(PERSONAL_INFO.fullName)}</h1>
    <p style="margin: 0 0 4pt 0; font-size: 11pt; font-weight: bold; color: #dc2626;">${escapeHtml(PERSONAL_INFO.role)}</p>
    <p style="margin: 0; font-size: 9pt; color: #3f3f46;">
      ${escapeHtml(PERSONAL_INFO.location)} · ${escapeHtml(PERSONAL_INFO.email)}<br/>
      GitHub: <a href="${escapeHtml(PERSONAL_INFO.githubProjects)}">${escapeHtml(PERSONAL_INFO.githubProjects)}</a> ·
      LinkedIn: <a href="${escapeHtml(PERSONAL_INFO.linkedin)}">${escapeHtml(PERSONAL_INFO.linkedin)}</a> ·
      Credly: <a href="${escapeHtml(PERSONAL_INFO.credly)}">Verified Badges</a>
    </p>
  </div>

  <h2>Professional Summary</h2>
  <p style="margin: 0; font-size: 10pt; line-height: 1.45;">${escapeHtml(CV_DATA.summary)}</p>

  <h2>Technical Competencies</h2>
  ${skillsHtml}

  <h2>Cloud Security & Ethical Hacking Projects</h2>
  ${projectsHtml}

  <h2>Verified Certifications & Credentials</h2>
  <ul style="margin: 0 0 0 16pt; padding: 0; font-size: 9.5pt; line-height: 1.4;">
    ${certsHtml}
  </ul>

  <h2>Cybersecurity Teaching & Community</h2>
  <ul style="margin: 0 0 4pt 16pt; padding: 0; font-size: 9.5pt; line-height: 1.4;">
    ${teachingHtml}
  </ul>
  <p style="margin: 0; font-size: 9pt; color: #3f3f46;">
    Technical Write-ups: <a href="${escapeHtml(PERSONAL_INFO.medium)}">${escapeHtml(PERSONAL_INFO.medium)}</a> ·
    Practice Labs: <a href="${escapeHtml(PERSONAL_INFO.tryhackme)}">${escapeHtml(PERSONAL_INFO.tryhackme)}</a>
  </p>

  <h2>Education & Specialized Training</h2>
  ${eduHtml}
</body>
</html>`;

  const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Muhammed_Abdulazeez_Cloud_Security_Resume.doc';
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
  link.download = 'Muhammed_Abdulazeez_Resume_ATS.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
