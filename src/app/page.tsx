import Link from "next/link";
import Image from "next/image";
import { loadSiteConfig } from "@/lib/config";
import { ServerStatusCard } from "@/components/server-status-card";

export default async function Home() {
  const config = await loadSiteConfig();
  const serverAddress = `${config.server.host}:${config.server.port}`;

  return (
    <div className="min-h-screen text-white">
      <main className="mx-auto w-full max-w-6xl px-6 py-8 md:px-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-md">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">Minecraft Server</p>
            <h1 className="text-3xl font-extrabold tracking-tight">{config.siteName}</h1>
            <p className="text-sm text-zinc-200">{config.tagline}</p>
          </div>
          <nav className="flex gap-3">
            <a
              href={config.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20"
            >
              Discord
            </a>
            <Link
              href="/admin"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20"
            >
              Admin
            </Link>
          </nav>
        </header>

        <section className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-md">
            <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyan-100">
              Version 1.21+
            </p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">{config.hero.title}</h2>
            <p className="mt-4 max-w-xl text-zinc-200">{config.hero.subtitle}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div
                className="rounded-xl px-5 py-3 text-sm font-bold text-black"
                style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
              >
                {config.hero.primaryCtaText}: {serverAddress}
              </div>
              <a
                href={config.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold hover:bg-white/20"
              >
                {config.hero.secondaryCtaText}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/35 p-4 backdrop-blur-md">
            <Image
              src={config.images.hero || "/hero-default.svg"}
              alt="Azegon SMP hero"
              width={900}
              height={450}
              className="h-full w-full rounded-2xl object-cover"
              priority
            />
          </div>
        </section>

        <section className="mt-6 grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
          <ServerStatusCard
            host={config.server.host}
            port={config.server.port}
            versionText="1.21+"
            discordUrl={config.discordUrl}
          />

          <div className="rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-md">
            <h3 className="text-2xl font-bold">About {config.siteName}</h3>
            <p className="mt-3 text-zinc-200">{config.aboutText}</p>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {config.features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur-md"
            >
              <h4 className="text-lg font-bold">{feature.title}</h4>
              <p className="mt-2 text-sm text-zinc-200">{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-md">
          <h3 className="text-2xl font-bold">FAQ</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {config.faq.map((item) => (
              <div key={item.q} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold">{item.q}</p>
                <p className="mt-2 text-sm text-zinc-200">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-5 text-center text-sm text-zinc-300">
          {config.footerText}
        </footer>
      </main>
    </div>
  );
}
