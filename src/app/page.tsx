import { FAQS, PARKS, SERVICES, listPlaydates } from '@/lib/catalog';
import { PetChat } from './PetChat';

const playdates = listPlaydates();

export default function Home() {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 pb-28 pt-5 sm:px-6">
      <header className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">PetLuvs Ask</p>
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl leading-tight sm:text-4xl">
            Find care, parks and playdates
          </h1>
        </div>
        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
          Demo data
        </span>
      </header>

      <section className="mb-6 rounded-3xl bg-[var(--card)] p-5 shadow-sm ring-1 ring-[var(--line)]">
        <p className="text-base leading-7 text-[var(--muted)]">
          Ask in your own words. The answer runs on your ChatGPT, Claude, Gemini or OpenRouter account
          through TensorPass. This site holds no AI provider key.
        </p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          On a phone, connect with the TensorPass app. On a computer, use the AI Wallet extension
          or sign in with OpenRouter.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-[family-name:var(--font-fraunces)] text-2xl">Services</h2>
        <div className="grid gap-3">
          {SERVICES.map((service) => (
            <article key={service.id} className="rounded-2xl bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{service.name}</h3>
                  <p className="text-sm text-[var(--muted)]">
                    {service.category} · {service.neighborhood}, {service.city}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold text-[var(--accent)]">from ${service.priceFromUsd}</p>
              </div>
              <p className="mt-2 text-sm leading-6">{service.summary}</p>
              <p className="mt-2 text-xs text-[var(--muted)]">{service.hours} · {service.phone}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-[family-name:var(--font-fraunces)] text-2xl">Parks</h2>
        <div className="grid gap-3">
          {PARKS.map((park) => (
            <article key={park.id} className="rounded-2xl bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
              <h3 className="text-lg font-semibold">{park.name}</h3>
              <p className="text-sm text-[var(--muted)]">
                {park.neighborhood} · {park.fenced ? 'Fenced' : 'Open trail'} · {park.hours}
              </p>
              <p className="mt-2 text-sm leading-6">{park.notes}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-[family-name:var(--font-fraunces)] text-2xl">Playdates</h2>
        <div className="grid gap-3">
          {playdates.map((playdate) => (
            <article key={playdate.id} className="rounded-2xl bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
              <h3 className="text-lg font-semibold">{playdate.title}</h3>
              <p className="text-sm text-[var(--muted)]">{playdate.when} · {playdate.park}</p>
              <p className="mt-2 text-sm leading-6">{playdate.notes}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-[family-name:var(--font-fraunces)] text-2xl">FAQ</h2>
        <div className="grid gap-3">
          {FAQS.map((faq) => (
            <article key={faq.id} className="rounded-2xl bg-[var(--card)] p-4 ring-1 ring-[var(--line)]">
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="pb-4 text-xs leading-5 text-[var(--muted)]">
        Independent demo built with TensorPass AI Connect. Not affiliated with or endorsed by TensorPass.
        PLAYDATES and SERVICES are fictional demo listings for Dallas and Plano.
      </footer>

      <PetChat />
    </div>
  );
}
