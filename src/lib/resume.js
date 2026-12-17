// The resume button only appears once a resume file exists, so the site never links to a missing PDF.
// To enable it, save your CV as src/assets/resume.pdf and rebuild.
const files = import.meta.glob('../assets/resume.pdf', { eager: true, query: '?url', import: 'default' })

export const resumeUrl = Object.values(files)[0] ?? null
