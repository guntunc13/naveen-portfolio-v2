import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './ui/SocialIcons'

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex items-center gap-4">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="hover:text-cyan"><LinkedInIcon className="h-4 w-4" /></a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="hover:text-cyan"><GitHubIcon className="h-4 w-4" /></a>
          )}
          <a href="#top" className="hover:text-cyan">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
