export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-125 w-125 rounded-full bg-red-500/20 blur-3xl" />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#" className="text-xl font-bold tracking-tight">
          Nexlevr<span className="text-red-600">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a href="#" className="hover:text-red-600">Nexus</a>
          <a href="#" className="hover:text-red-600">Proof</a>
          <a href="#" className="hover:text-red-600">Tasks</a>
          <a href="#" className="hover:text-red-600">Internship</a>
        </nav>

        <a
          href="https://cal.com/janeesh"
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-600"
        >
          Call
        </a>
      </header>

      <section className="relative mx-auto flex max-w-6xl flex-col px-5 pb-24 pt-16 md:pt-28">
        <p className="mb-6 text-xs font-medium uppercase tracking-widest text-neutral-500">
          Products · Brands · Learning
        </p>

        <span className="mb-4 w-fit rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium">
          What we do
        </span>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-7xl">
          We turn AI into business advantage.
        </h1>

        <p className="mt-6 text-lg font-medium text-neutral-800 md:text-xl">
          Strategy, design and engineering under one roof.
        </p>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600">
          We build intelligent products, automate complex operations, and
          engineer AI-powered systems that help ambitious businesses unlock
          efficiency, accelerate growth, and stay ahead.
        </p>

        <div className="mt-10 flex items-center gap-3 text-sm text-neutral-500">
          <span className="h-2 w-2 rounded-full bg-red-600" />
          Remote-first · Worldwide
        </div>
      </section>
    </main>
  );
}