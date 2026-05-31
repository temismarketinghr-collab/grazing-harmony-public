export default function Footer() {
  return (
    <footer className="bg-cream px-6 pb-16 pt-10 text-center">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <span className="mb-6 h-px w-16 bg-charcoal/15" />

        <img
          src="/logo.svg"
          alt="Grazing Harmony"
          className="h-12 w-12 text-burgundy"
          style={{ color: "#6B2737" }}
        />

        <p className="mt-5 font-display text-2xl font-medium tracking-luxe text-charcoal">
          GRAZING HARMONY
        </p>
        <p className="mt-2 font-body text-[0.7rem] uppercase tracking-wide2 text-charcoal/50">
          Gathered with care
        </p>

        <p className="mt-8 font-body text-xs tracking-wide text-charcoal/55">
          © 2026 Grazing Harmony
        </p>
      </div>
    </footer>
  );
}
