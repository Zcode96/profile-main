import { profile } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-slate-950 py-8 text-sm text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono text-xs">Built with Next.js and Tailwind CSS</p>
      </div>
    </footer>
  )
}
