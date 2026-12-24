import { HeroArtwork } from "@/components/HeroArtwork";
import { JoinForm } from "@/components/JoinForm";
import {
  AitaKokaIcon,
  EkhajIcon,
  GhorIcon,
  LittleOnesIcon,
  XopunIcon,
} from "@/components/ProgramIcons";
import { getCampaignMetrics } from "@/lib/supabase/queries";
import type { SupporterIntent } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

const VALID_INTENTS: ReadonlySet<string> = new Set([
  "member",
  "volunteer",
  "meal",
  "help",
  "drop_01",
]);

const BELONG_STEPS = [
  {
    number: "01",
    title: "Be a member",
    body: "₹99 a month, the price of a few cups of tea. Get a numbered Moromor Foundation card.",
  },
  {
    number: "02",
    title: "Wear it",
    body: "MOROMOR across your chest says you're part of this.",
  },
  {
    number: "03",
    title: "Give time",
    body: "Adopt an Aita, mentor a dreamer, serve an Ekhaj, in your district or abroad.",
  },
  {
    number: "04",
    title: "Have a say",
    body: "Every year, members vote on the next cause Moromor Foundation takes up.",
  },
  {
    number: "05",
    title: "See everything",
    body: "Every rupee in, every rupee out, every life touched. Public, always.",
  },
] as const;

function formatCount(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}

type HomePageProps = {
  searchParams: Promise<{ intent?: string | string[] }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const [{ metrics, connected }, resolvedSearchParams] = await Promise.all([
    getCampaignMetrics(),
    searchParams,
  ]);
  const rawIntent = Array.isArray(resolvedSearchParams.intent)
    ? resolvedSearchParams.intent[0]
    : resolvedSearchParams.intent;
  const initialIntent: SupporterIntent =
    rawIntent && VALID_INTENTS.has(rawIntent)
      ? (rawIntent as SupporterIntent)
      : "member";

  const kombolGoal = metrics.warm_things_goal > 0 ? metrics.warm_things_goal : 1000;
  const kombolPercent =
    metrics.warm_things_given === 0
      ? 4
      : Math.min(100, Math.max(4, Math.round((metrics.warm_things_given / kombolGoal) * 100)));

  return (
    <div className="bg-white text-[17px] leading-[1.6] text-[#2A1A17]">
      {/* Header */}
      <header className="border-b border-[#E6E1DA]">
        <nav className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5">
          <a
            href="#top"
            className="flex flex-col gap-[2px] text-inherit no-underline"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/moromor-wordmark.svg"
              alt="MOROMOR"
              width={170}
              height={24}
              className="block h-auto w-[170px]"
            />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#6B5650]">
              FOUNDATION
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#what"
              className="font-medium text-[#2A1A17] no-underline hover:text-[#B3262F]"
            >
              What we do
            </a>
            <a
              href="#kombol"
              className="font-medium text-[#2A1A17] no-underline hover:text-[#B3262F]"
            >
              Ek Moromor Kombol
            </a>
            <a
              href="#belong"
              className="font-medium text-[#2A1A17] no-underline hover:text-[#B3262F]"
            >
              Belong
            </a>
            <a
              href="#wear"
              className="font-medium text-[#2A1A17] no-underline hover:text-[#B3262F]"
            >
              Wear
            </a>
            <a
              href="#join"
              className="btn-red box-border inline-flex min-h-[44px] items-center rounded-full px-[22px] py-3 font-semibold no-underline"
            >
              Join for ₹99 a month
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section
          id="top"
          className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-[88px] pt-[72px]"
        >
          <div className="min-w-0 flex-[1_1_480px]">
            <p className="m-0 mb-4 text-[13px] font-semibold tracking-[0.2em] text-[#B3262F]">
              EVERY ASSAMESE&apos;S FOUNDATION
            </p>
            <h1 className="font-display m-0 text-[clamp(44px,6vw,76px)] font-extrabold leading-[1.02] tracking-[-0.01em] text-[#2A1A17]">
              For everyone who needs a little love.
            </h1>
            <p className="m-0 mt-6 max-w-[560px] text-[20px] leading-[1.55] text-[#6B5650]">
              Moromor Foundation gives meals, care and a chance to the children
              who need someone in their corner, the young dreamers who are on
              their own, and the elders still working to survive.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#join"
                className="btn-red box-border inline-flex min-h-12 items-center rounded-full px-7 py-[14px] font-semibold no-underline"
              >
                Become a member · ₹99 a month
              </a>
              <a
                href="#ekhaj"
                className="btn-red-outline box-border inline-flex min-h-12 items-center rounded-full px-[26px] py-3 font-semibold no-underline"
              >
                Feed an Aita today
              </a>
            </div>
          </div>

          <HeroArtwork />
        </section>

        {/* Statement Banner */}
        <section className="bg-[#B3262F] text-white">
          <div className="mx-auto flex max-w-[1200px] flex-wrap gap-8 px-6 py-16">
            <p className="font-display m-0 flex-[1_1_280px] text-[32px] font-bold leading-[1.15]">
              No child in Assam without love.
            </p>
            <p className="font-display m-0 flex-[1_1_280px] text-[32px] font-bold leading-[1.15]">
              No young dreamer without someone backing them.
            </p>
            <p className="font-display m-0 flex-[1_1_280px] text-[32px] font-bold leading-[1.15]">
              No elder working to the end without care.
            </p>
          </div>
        </section>

        {/* What We Do */}
        <section
          id="what"
          className="mx-auto max-w-[1200px] px-6 py-24"
        >
          <p className="m-0 mb-3 text-[13px] font-semibold tracking-[0.2em] text-[#B3262F]">
            WHAT WE DO
          </p>
          <h2 className="font-display m-0 max-w-[760px] text-[clamp(34px,4vw,48px)] font-extrabold leading-[1.08] text-[#2A1A17]">
            Love goes missing at the two ends of life. We fill the gaps.
          </h2>

          <div className="mt-12 flex flex-wrap gap-5">
            <article className="box-border flex-[1_1_340px] rounded-[24px] bg-[#F7DAD3] p-8">
              <LittleOnesIcon />
              <h3 className="font-display m-0 mb-1 mt-4 text-[26px] font-bold leading-[1.2]">
                Moromor Little Ones
              </h3>
              <p className="m-0 text-[14px] text-[#6B5650]">For children</p>
              <p className="m-0 mt-[14px]">
                Warm clothes, school bags, birthdays, meals and a regular
                visitor for children in homes and struggling families.
              </p>
            </article>

            <article className="box-border flex-[1_1_340px] rounded-[24px] bg-[#D5EBE7] p-8">
              <XopunIcon />
              <h3 className="font-display m-0 mb-1 mt-4 text-[26px] font-bold leading-[1.2]">
                Moromor Xopun
              </h3>
              <p className="m-0 text-[14px] text-[#6B5650]">
                For young dreamers · <i>xopun</i> means dream
              </p>
              <p className="m-0 mt-[14px]">
                A mentor, a small dream grant for a course or a first project,
                and help when they leave home to chase it.
              </p>
            </article>

            <article className="box-border flex-[1_1_340px] rounded-[24px] bg-[#F7F5F2] p-8">
              <AitaKokaIcon />
              <h3 className="font-display m-0 mb-1 mt-4 text-[26px] font-bold leading-[1.2]">
                Moromor Aita-Koka
              </h3>
              <p className="m-0 text-[14px] text-[#6B5650]">
                For elders · grandmother and grandfather
              </p>
              <p className="m-0 mt-[14px]">
                A hot meal, health check-ups, company, and a little monthly
                support for elders who still have to work.
              </p>
            </article>

            <article
              id="ekhaj"
              className="box-border flex-[1_1_340px] rounded-[24px] bg-[#F2A81D] p-8 text-[#3A2208]"
            >
              <EkhajIcon />
              <h3 className="font-display m-0 mb-1 mt-4 text-[26px] font-bold leading-[1.2]">
                Moromor Ekhaj
              </h3>
              <p className="m-0 text-[14px]">
                For everyone who&apos;s hungry · <i>ekhaj</i> means a meal
              </p>
              <p className="m-0 mt-[14px]">
                A hot, home-style Assamese meal served with love. Anyone can buy
                one for someone else.
              </p>
            </article>

            <article className="box-border flex-[1_1_340px] rounded-[24px] bg-[#2A1A17] p-8 text-white">
              <GhorIcon />
              <h3 className="font-display m-0 mb-1 mt-4 text-[26px] font-bold leading-[1.2]">
                Moromor Ghor
              </h3>
              <p className="m-0 text-[14px] text-[#E6E1DA]">
                A home · children and elders together
              </p>
              <p className="m-0 mt-[14px]">
                One roof where children who need grandparents and elders who
                need grandchildren spend their days together.
              </p>
            </article>
          </div>
        </section>

        {/* Ek Moromor Kombol Campaign */}
        <section id="kombol" className="bg-[#F7F5F2]">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-6 py-[88px]">
            <div className="min-w-0 flex-[1_1_460px]">
              <p className="m-0 mb-3 text-[13px] font-semibold tracking-[0.2em] text-[#B3262F]">
                OUR FIRST CAMPAIGN
              </p>
              <h2 className="font-display m-0 text-[clamp(34px,4vw,48px)] font-extrabold leading-[1.08] text-[#2A1A17]">
                Ek Moromor Kombol. One blanket of love.
              </h2>
              <p className="m-0 mt-5 text-[19px] text-[#6B5650]">
                Bring one blanket to the Moromor Foundation Corner at the
                Brahmaputra Winter Carnival, 28 Dec – 3 Jan. Every one reaches a
                neighbour by 15 January, and we&apos;ll show you where it went.
              </p>
            </div>

            <div className="box-border flex-[1_1_420px] rounded-[24px] border border-[#E6E1DA] bg-white p-9">
              <p className="font-display m-0 text-[80px] font-extrabold leading-none text-[#B3262F]">
                {formatCount(metrics.warm_things_given)}
              </p>
              <p className="m-0 mb-5 mt-2 font-semibold text-[#2A1A17]">
                warm things given by Guwahati so far
              </p>
              <div
                role="progressbar"
                aria-label={`Progress towards ${formatCount(kombolGoal)} warm things`}
                aria-valuenow={metrics.warm_things_given}
                aria-valuemin={0}
                aria-valuemax={kombolGoal}
                className="h-4 overflow-hidden rounded-full bg-[#F7DAD3]"
              >
                <div
                  className="h-full rounded-full bg-[#B3262F] transition-[width] duration-500"
                  style={{ width: `${kombolPercent}%` }}
                />
              </div>
              <p className="m-0 mt-[10px] text-[14px] text-[#6B5650]">
                Goal: {formatCount(kombolGoal)} by 3 January. Updated daily
                during the carnival.
              </p>
            </div>
          </div>
        </section>

        {/* Belong */}
        <section id="belong" className="mx-auto max-w-[1200px] px-6 py-24">
          <p className="m-0 mb-3 text-[13px] font-semibold tracking-[0.2em] text-[#B3262F]">
            EVERYONE&apos;S FOUNDATION
          </p>
          <h2 className="font-display m-0 max-w-[760px] text-[clamp(34px,4vw,48px)] font-extrabold leading-[1.08] text-[#2A1A17]">
            You don&apos;t donate to Moromor Foundation. You belong to it.
          </h2>

          <ol className="m-0 mt-12 flex list-none flex-wrap gap-5 p-0">
            {BELONG_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex-[1_1_200px] border-t-4 border-[#B3262F] pt-[18px]"
              >
                <p className="font-display m-0 text-[40px] font-extrabold leading-none text-[#B3262F]">
                  {step.number}
                </p>
                <h3 className="m-0 mb-1.5 mt-[10px] text-[20px] font-semibold text-[#2A1A17]">
                  {step.title}
                </h3>
                <p className="m-0 text-[#6B5650]">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Open Books */}
        <section className="bg-[#D5EBE7]">
          <div className="mx-auto max-w-[1200px] px-6 py-20">
            <p className="m-0 mb-3 text-[13px] font-semibold tracking-[0.2em] text-[#1D6B66]">
              WHERE IT WENT
            </p>
            <h2 className="font-display m-0 text-[clamp(30px,3.5vw,42px)] font-extrabold leading-[1.1] text-[#2A1A17]">
              Open books, from day one.
            </h2>

            <div className="mt-9 flex flex-wrap gap-5">
              <div className="flex-[1_1_220px] rounded-[20px] bg-white p-7">
                <p className="font-display m-0 text-[48px] font-extrabold leading-none text-[#1D6B66]">
                  {formatCount(metrics.lives_touched)}
                </p>
                <p className="m-0 mt-2 font-semibold text-[#2A1A17]">
                  Lives touched this year
                </p>
              </div>

              <div className="flex-[1_1_220px] rounded-[20px] bg-white p-7">
                <p className="font-display m-0 text-[48px] font-extrabold leading-none text-[#1D6B66]">
                  {formatCount(metrics.meals_served)}
                </p>
                <p className="m-0 mt-2 font-semibold text-[#2A1A17]">
                  Meals served through Ekhaj
                </p>
              </div>

              <div className="flex-[1_1_220px] rounded-[20px] bg-white p-7">
                <p className="font-display m-0 text-[48px] font-extrabold leading-none text-[#1D6B66]">
                  {formatCount(metrics.members_count)}
                </p>
                <p className="m-0 mt-2 font-semibold text-[#2A1A17]">
                  Members giving ₹99 a month
                </p>
              </div>

              <div className="flex-[1_1_220px] rounded-[20px] bg-white p-7">
                <p className="font-display m-0 text-[48px] font-extrabold leading-none text-[#1D6B66]">
                  ₹{formatCount(metrics.rupees_raised_and_spent)}
                </p>
                <p className="m-0 mt-2 font-semibold text-[#2A1A17]">
                  Raised and spent, with receipts
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Wear the Love */}
        <section
          id="wear"
          className="mx-auto max-w-[1200px] px-6 py-[104px] text-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/moromor-wordmark.svg"
            alt="MOROMOR"
            width={720}
            height={102}
            className="mx-auto block h-auto w-[min(720px,100%)]"
          />
          <h2 className="font-display m-0 mt-10 text-[clamp(30px,3.5vw,42px)] font-extrabold leading-[1.1] text-[#2A1A17]">
            Wear the love.
          </h2>
          <p className="mx-auto mb-0 mt-[14px] max-w-[620px] text-[19px] text-[#6B5650]">
            One word across the chest. Tea, wear and good things made in Assam,
            and every rupee of profit goes to Moromor Foundation&apos;s work.
          </p>
          <a
            href="?intent=drop_01#join"
            className="btn-ink-outline box-border mt-7 inline-flex min-h-12 items-center rounded-full px-[26px] py-3 font-semibold no-underline"
          >
            Tell me when Drop 01 is out
          </a>
        </section>

        {/* Join Form */}
        <section id="join" className="bg-[#B3262F] text-white">
          <div className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-6 py-[88px]">
            <div className="min-w-0 flex-[1_1_400px]">
              <h2 className="font-display m-0 text-[clamp(36px,4.5vw,56px)] font-extrabold leading-[1.05]">
                Ahok. Come be part of it.
              </h2>
              <p className="m-0 mt-5 max-w-[460px] text-[19px]">
                Give a little, volunteer a little, or ask for a little. For
                yourself or a neighbour. No questions that embarrass, ever.
              </p>
            </div>

            <JoinForm
              supabaseConnected={connected}
              initialIntent={initialIntent}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto flex max-w-[1200px] flex-wrap items-start justify-between gap-8 px-6 pb-10 pt-14">
        <div className="flex flex-col gap-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/moromor-wordmark.svg"
            alt="MOROMOR"
            width={150}
            height={21}
            className="block h-auto w-[150px]"
          />
          <p className="m-0 text-[14px] text-[#6B5650]">
            Moromor Foundation (in registration) · A City Mela initiative
            <br />
            Made with love in Guwahati, Assam
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-[15px]">
          <a href="#what" className="text-[#2A1A17] hover:text-[#B3262F]">
            What we do
          </a>
          <a href="#belong" className="text-[#2A1A17] hover:text-[#B3262F]">
            Belong
          </a>
          <a
            href="?intent=volunteer#join"
            className="text-[#2A1A17] hover:text-[#B3262F]"
          >
            Volunteer
          </a>
          <a
            href="?intent=help#join"
            className="text-[#2A1A17] hover:text-[#B3262F]"
          >
            Need help?
          </a>
          <a
            href="https://www.instagram.com/moromor.in"
            target="_blank"
            rel="noreferrer"
            className="text-[#2A1A17] hover:text-[#B3262F]"
          >
            @moromor.in
          </a>
        </div>
      </footer>
    </div>
  );
}
