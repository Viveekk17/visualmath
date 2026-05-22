export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold font-[family-name:var(--font-poppins)] text-accent-gold">
              Visual
            </span>
            <span className="text-sm font-bold font-[family-name:var(--font-poppins)] text-accent-indigo">
              Math
            </span>
            <span className="text-xs text-text-muted ml-2">
              K-10 Interactive Learning
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-xs text-text-muted">
            <span>10 Formulas</span>
            <span className="h-3 w-px bg-surface-border" />
            <span>5 Categories</span>
            <span className="h-3 w-px bg-surface-border" />
            <span>AI-Powered Hints</span>
          </div>

          {/* Copyright */}
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} VisualMath. Built for learners.
          </p>
        </div>
      </div>
    </footer>
  );
}
