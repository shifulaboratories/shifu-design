import type { Metadata } from "next";
import { Command, CopyButton } from "@/components/site/copy-button";
import { LibraryDrift } from "@/components/site/library-drift";
import { LibraryPreview } from "@/components/site/library-preview";
import { PageHeader } from "@/components/site/page-header";
import { PageSchema } from "@/components/site/page-schema";
import { buttonVariants } from "@/components/ui/button";
import { LIBRARY_HOSTS, LIBRARY_REPO_URL } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/library");

const why = [
  ["Everything looks like you", "Your colours, type, components and rules live in one place. The website, the app and the sales proposal all start from them."],
  ["Agents stop guessing", "Claude Code, Cursor and Codex read your library before they make a page, and check their work against it after."],
  ["You correct things once", "Say what was wrong. It becomes a rule every agent follows, with an automatic check where one is possible."],
  ["Good work gets used again", "Save a card that came out well, or one you found on another site. Tell your agent “add this one”, and it’s there for everyone."],
  ["Anyone can look it up", "Every part is on one page, live, with its code. Change your blue to green and watch all of it follow before you save."],
  ["It belongs to you", "It’s plain files in your own GitHub, free and open source. There’s no subscription, and nothing to move out of later."],
];

const ask = `Set up our design library. Make a private copy of ${LIBRARY_REPO_URL} for our company with "Use this template", clone it to a folder where it can stay, then follow its AGENTS.md.`;

const title = "display max-w-2xl text-5xl";
const link = "text-foreground underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function LibraryPage() {
  return (
    <>
      <PageSchema path="/library" />
      <PageHeader
        title="Your company’s own design library"
        description="One home for how your company looks, which people and agents build from. You run it yourself. Show it to everyone, or only to your team."
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href="#start" className={buttonVariants({ size: "lg", className: "text-sm" })}>
            Start yours
          </a>
          <a href={LIBRARY_REPO_URL} className={buttonVariants({ size: "lg", variant: "ghost", className: "text-sm" })}>
            See it on GitHub
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto flex max-w-7xl flex-col gap-28 px-5 md:gap-36">
        <LibraryPreview />

        <section aria-labelledby="why">
          <h2 id="why" className={title}>Why every company should have one</h2>
          <p className="mt-5 mb-10 max-w-xl leading-relaxed text-muted">
            Everyone in a company can make a page now, with an agent and a sentence. Without something to build from, each one comes out looking like a different company.
          </p>
          <LibraryDrift />
          <ul className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(([name, text]) => (
              <li key={name}>
                <h3 className="font-medium">{name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="who">
          <h2 id="who" className={title}>Show it off, or keep it to yourselves</h2>
          <div className="mt-10 grid border border-border md:grid-cols-2 max-md:divide-y md:divide-x">
            <div className="p-7 md:p-10">
              <h3 className="font-medium">Public</h3>
              <p className="mt-2 leading-relaxed text-muted">
                IBM does this with <a href="https://carbondesignsystem.com" className={link}>Carbon</a>. Clients and future colleagues see how much care you take, partners use the right parts, and anyone can learn from your work.
              </p>
              <p className="mt-5 leading-relaxed">Use a public repository and put the gallery online.</p>
            </div>
            <div className="p-7 md:p-10">
              <h3 className="font-medium">Private</h3>
              <p className="mt-2 leading-relaxed text-muted">
                Only the people you let in can see it. Everyone opens the gallery on their own computer, or you put it online behind a login.
              </p>
              <p className="mt-5 leading-relaxed">Use a private repository. If you put it online, turn on the login as well, because a website is public until you do.</p>
            </div>
          </div>
        </section>

        <section id="start" aria-labelledby="start-title" className="scroll-mt-24">
          <h2 id="start-title" className={title}>Start yours</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">
            Pick where it should live. You get your own copy on GitHub, and a website that updates each time you save something.
          </p>
          <ul className="mt-10 border-t border-border">
            {LIBRARY_HOSTS.map((host, i) => (
              <li key={host.name} className="grid gap-5 border-b border-border py-7 md:grid-cols-[10rem_1fr_auto] md:items-center md:gap-10">
                <h3 className="font-medium">{host.name}</h3>
                <p className="max-w-2xl leading-relaxed text-muted">{host.fit} {host.login}</p>
                <a href={host.url} className={buttonVariants({ size: "lg", variant: i ? "outline" : "primary", className: "w-48 text-sm" })}>
                  Start on {host.name}
                </a>
              </li>
            ))}
            <li className="grid gap-5 border-b border-border py-7 md:grid-cols-[10rem_1fr_auto] md:items-center md:gap-10">
              <h3 className="font-medium">Just GitHub</h3>
              <p className="max-w-2xl leading-relaxed text-muted">No website. Everyone opens the gallery on their own computer. You can put it online whenever you like.</p>
              <a href={`${LIBRARY_REPO_URL}/generate`} className={buttonVariants({ size: "lg", variant: "outline", className: "w-48 text-sm" })}>
                Copy on GitHub
              </a>
            </li>
          </ul>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
            Somewhere else? Any host for plain files works. The <a href={`${LIBRARY_REPO_URL}#put-it-online`} className={link}>guide</a> has the settings, and how to turn on a login.
          </p>

          <div className="mt-20 grid gap-10 lg:grid-cols-2 [&>*]:min-w-0">
            <div>
              <h3 className="font-medium">Then make it yours</h3>
              <p className="mt-2 mb-5 max-w-lg leading-relaxed text-muted">
                Clone your copy and run this in its folder. A page opens where you type your company’s name, pick a look, and connect your agents. You need git and Node.js 20 or newer.
              </p>
              <Command value="node library.mjs" />
            </div>
            <div className="border border-border bg-surface p-7">
              <h3 className="font-medium">Or let your agent do all of it</h3>
              <p className="mt-2 mb-5 leading-relaxed break-words text-muted">{ask}</p>
              <CopyButton value={ask} label="Copy for your agent" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
