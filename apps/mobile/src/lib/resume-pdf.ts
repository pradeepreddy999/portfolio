import { resume } from '@portfolio/content/resume-data'
import { File, Paths } from 'expo-file-system'
import * as Print from 'expo-print'
import * as Sharing from 'expo-sharing'

function escape(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function resumeHtml() {
  const experience = resume.experience
    .map(
      (job) => `
        <div class="row"><b>${escape(job.title)} · ${escape(job.company)}</b><span>${escape(job.dates)}</span></div>
        <ul>${job.bullets.map((b) => `<li>${escape(b)}</li>`).join('')}</ul>`,
    )
    .join('')
  const projects = resume.projects
    .map(
      (project) => `
        <div class="row"><b>${escape(project.title)}</b><span>${escape(project.dates)}</span></div>
        <p>${escape(project.description)}<br><i>${escape(project.tech.join(', '))}</i></p>`,
    )
    .join('')
  const skills = resume.skills
    .map(
      (group) =>
        `<p><b>${escape(group.label)}:</b> ${escape(group.items.join(', '))}</p>`,
    )
    .join('')

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { margin: 40px; }
    body { font: 11px/1.45 Helvetica, Arial, sans-serif; color: #171717; }
    h1 { font-size: 22px; margin: 0; }
    h2 { font-size: 13px; border-bottom: 1px solid #ccc; margin: 16px 0 6px; padding-bottom: 3px; }
    p { margin: 2px 0 8px; }
    ul { margin: 3px 0 10px; padding-left: 16px; }
    .row { display: flex; justify-content: space-between; gap: 12px; }
    .muted, .row span { color: #666; }
  </style></head><body>
    <h1>${escape(resume.name)}</h1>
    <div>${escape(resume.title)}</div>
    <div class="muted">${escape(resume.email)} · ${escape(resume.github)} · ${escape(resume.linkedin)}</div>
    <h2>Summary</h2><p>${escape(resume.summary)}</p>
    <h2>Skills</h2>${skills}
    <h2>Experience</h2>${experience}
    <h2>Projects</h2>${projects}
  </body></html>`
}

export async function shareResumePdf() {
  const { base64 } = await Print.printToFileAsync({
    html: resumeHtml(),
    base64: true,
  })
  if (!base64) throw new Error('The PDF came back empty')

  // Expo Go can't share files from the folder expo-print writes to, and this
  // also gives the shared file a readable name.
  const name = `${resume.name.replace(/\s+/g, '_')}_Resume.pdf`
  const file = new File(Paths.cache, name)
  await file.write(base64, { encoding: 'base64' })
  await Sharing.shareAsync(file.uri, {
    mimeType: 'application/pdf',
    UTI: 'com.adobe.pdf',
    dialogTitle: `${resume.name} – Résumé`,
  })
}
