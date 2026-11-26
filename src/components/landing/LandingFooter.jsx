export default function LandingFooter() {
  return (
    <footer className="relative z-20 px-6 pb-7 sm:pb-9">
      <div className="reveal mx-auto w-full max-w-4xl border-t border-ink/10 pt-5 [animation-delay:320ms]">
        <div className="flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.28em] sm:flex-row sm:justify-between">
          <a
            href="https://www.instagram.com/zyx2k.dxb/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center text-white transition-opacity duration-300 hover:opacity-80"
          >
            <span className="relative pb-1">
              Instagram · @zyx2k.dxb
              <span className="absolute inset-x-0 bottom-0 h-px w-0 bg-white transition-[width] duration-500 ease-out group-hover:w-full" />
            </span>
          </a>
          <p className="text-ink/40">© ZYX2K</p>
        </div>
      </div>
    </footer>
  );
}