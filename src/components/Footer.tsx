import { ArrowUp } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons'

export function Footer() {
  const { person, contact } = portfolio
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-5 text-sm text-subtle sm:flex-row">
        <p>© {new Date().getFullYear()} {person.firstName} {person.lastName}. Built with React, Three.js &amp; Tailwind.</p>
        <div className="flex items-center gap-2">
          {contact.linkedin && (
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn !h-9 !w-9" aria-label="LinkedIn"><LinkedInIcon className="h-4 w-4" /></a>
          )}
          {contact.github && (
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="icon-btn !h-9 !w-9" aria-label="GitHub"><GitHubIcon className="h-4 w-4" /></a>
          )}
          <a href="#home" className="icon-btn !h-9 !w-9" aria-label="Back to top"><ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
