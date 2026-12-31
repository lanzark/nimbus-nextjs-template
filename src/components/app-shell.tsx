import type { ReactNode } from "react";

/**
 * The frame of every page. Its bar is in the company's second color, or white without one. Inside
 * Nimbus Header, remove the <header> here: Nimbus Header is the only bar, and the app's sections go
 * in it.
 */
export function AppShell({
  appName,
  nav,
  children,
}: {
  appName: string;
  nav?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-40 px-3 pt-3 md:px-4">
        <div className="mx-auto flex h-[50px] items-center gap-4 rounded-full border bg-brand pr-2 pl-5 text-brand-foreground shadow-lg [--ring:var(--brand-foreground)]">
          <span className="font-heading text-[15px] font-bold">{appName}</span>
          {nav && <nav className="flex gap-1 overflow-x-auto">{nav}</nav>}
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
