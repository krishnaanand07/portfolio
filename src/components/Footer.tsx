export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-8 text-center border-t border-[var(--color-border-light)] relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[var(--color-text-medium)] text-sm font-medium">
          &copy; {year} Krishna Anand Chauhan.
        </p>
        <p className="text-[var(--color-text-low)] text-sm flex items-center gap-2">
          Designed with structural simplicity. <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" />
        </p>
      </div>
    </footer>
  );
}
