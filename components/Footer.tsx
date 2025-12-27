import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/60 pt-8 text-sm text-slate-500">
      <div className="flex flex-col items-center justify-between gap-4 pb-8 sm:flex-row">
        <p>ShortForm Automator © {new Date().getFullYear()}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="https://youtube.com" className="hover:text-slate-200">
            Channel blueprint
          </Link>
          <Link href="https://creatoracademy.youtube.com/" className="hover:text-slate-200">
            Creator resources
          </Link>
          <Link href="mailto:ops@shortform-automator.app" className="hover:text-slate-200">
            Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
