import { createFileRoute } from "@tanstack/react-router";
import day1a from "@/assets/day1_coding_outside.jpg.asset.json";
import day1b from "@/assets/day1_quiet_corner.jpg.asset.json";
import day1c from "@/assets/day1_partner_building.jpg.asset.json";
import collage from "@/assets/hackathon_collage.jpg.asset.json";
import poster from "@/assets/hacksecure_event_poster.png.asset.json";
import day2Entrance from "@/assets/day2_galleria_entrance.png.asset.json";
import day2Banner from "@/assets/day2_absa_banner.png.asset.json";
import day2Panel from "@/assets/day2_absa_panel.png.asset.json";
import pitchLectern from "@/assets/presentation_lectern.png.asset.json";
import pitchSpeaking from "@/assets/presentation_speaking.png.asset.json";
import pitchVideo from "@/assets/presentation_pitch.mp4.asset.json";
import winnersGroup from "@/assets/winners_group_photo.png.asset.json";
import winnersFirst from "@/assets/winners_first_place.png.asset.json";
import winnersTeams from "@/assets/winners_teams_together.webp.asset.json";
import deskPrizes from "@/assets/lecturer_desk_prizes.png.asset.json";
import campusBoard from "@/assets/campus_first_place_board.png.asset.json";
import campusBoardSolo from "@/assets/campus_board_solo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Winning HackSecure 2026 — My Hackathon Story" },
      { name: "description", content: "How we won the HackSecure Innovation Challenge at the Africa Cybersecurity Indaba, sponsored by Absa." },
      { property: "og:title", content: "Winning HackSecure 2026" },
      { property: "og:description", content: "My story of winning the HackSecure cybersecurity hackathon." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Fill these in once available.
const PROJECT = {
  name: "Inkanini RS485",
  summary: "An inline bare-metal hardware firewall and real-time security dashboard that detects and blocks unauthorized physical command injections on legacy industrial serial lines — protecting SMME manufacturing and cold-storage equipment.",
  repoUrl: "https://github.com/Samukelisiwephiri/inkanini-rs485",
  liveUrl: "https://inkanini-rs485.vercel.app",
  simUrl: "https://wokwi.com/projects/479096850390703105",
};
const PHOTOS: { src: string; caption: string }[] = [
  { src: collage.url, caption: "Teams, mentors and pitches across both days of HackSecure 2026" },
];

const day1Photos = [
  { src: day1a.url, alt: "Coding on a laptop in a quiet spot outside the main hacking room" },
  { src: day1b.url, alt: "Me and my partner sitting on the floor against the wall, laptops open" },
  { src: day1c.url, alt: "My partner building on his laptop in the corridor" },
];

const day2Photos = [
  { src: day2Entrance.url, alt: "The Galleria conference and events venue entrance, with Absa flags outside" },
  { src: day2Banner.url, alt: "Absa 'Your story matters' pull-up banner beside the exhibition rooms" },
  { src: day2Panel.url, alt: "Panel discussion on the Absa 'Your story matters' stage" },
];

const pitchPhotos = [
  { src: pitchLectern.url, alt: "Our pitch in progress: one of us presenting from the lectern with the laptop while the other stands by the slide reading 'A valid Modbus command can still be unauthorised'" },
  { src: pitchSpeaking.url, alt: "The other one of us speaking into the microphone during the pitch, with the same slide behind us" },
];

const day2Swag = [
  "Absa printed container cup",
  "Laptop stand",
  "Pen",
  "Absa financial guidance book",
];

const timeline = [
  { tag: "Phase 01", title: "Registration", body: "Signed up for HackSecure, hosted by CyberM8 in partnership with Geekulcha as part of the Africa Cybersecurity Indaba." },
  { tag: "Phase 02", title: "Two weeks of workshops", body: "Pre-hackathon training on cybersecurity fundamentals, ethical hacking and secure coding sharpened the toolkit before the clock started." },
  { tag: "Day 1 · 27 Oct", title: "Kickoff & build", body: "Teams formed, the challenge was announced, and we went heads-down — building, testing and checking in with mentors through the day." },
  { tag: "Day 2 · 28 Oct", title: "Submit, pitch, win", body: "Final submission, a pitch in front of the judges, and then prize giving — where our project was announced as the winner." },
  { tag: "Phase 03", title: "Post-hackathon", body: "Winning opened the door to mentorship and incubation opportunities to take the solution further." },
];

const sponsors = ["Absa", "UJ SciiS", "SANReN", "City of Tshwane", "CyberM8", "Geekulcha"];

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground font-body">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span><span className="text-primary">●</span> hacksecure://winner</span>
          <nav className="hidden gap-6 sm:flex">
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#journey" className="hover:text-primary">Journey</a>
            <a href="#project" className="hover:text-primary">Project</a>
            <a href="#gallery" className="hover:text-primary">Gallery</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden grid-bg">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="font-mono text-sm text-primary">&gt; access granted_</p>
          <h1 className="mt-6 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
            We cracked it.<br />
            <span className="text-primary">HackSecure</span> 2026 winners.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            The story of two intense days at the HackSecure Innovation Challenge — Africa Cybersecurity Indaba's hackathon — from first idea to first place.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs">
            {["27–28 Oct 2026", "The Galleria", "Sponsored by Absa", "🏆 1st place"].map((t) => (
              <span key={t} className="border border-primary/40 bg-primary/10 px-3 py-1.5 text-primary">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">01 / The hackathon</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">What is HackSecure?</h2>
          </div>
          <div className="space-y-5 text-muted-foreground">
            <p>
              HackSecure is a two-day cybersecurity hackathon run as part of the{" "}
              <a className="text-primary underline underline-offset-4" href="https://www.cybersecurityindaba.africa/hacksecure/" target="_blank" rel="noreferrer">Africa Cybersecurity Indaba</a>.
              It brings together security enthusiasts, developers and innovators to build real-world solutions to pressing security challenges — with mentorship, resources and expert guidance along the way.
            </p>
            <p>
              The event is hosted by <strong className="text-foreground">CyberM8</strong> in partnership with <strong className="text-foreground">Geekulcha</strong>, and was held at The Galleria on 27–28 October 2026.
            </p>
            <div className="border-l-2 border-primary bg-card p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Sponsor spotlight</p>
              <p className="mt-2 text-foreground">
                <strong>Absa</strong> was one of the sponsors, backing the challenge and helping drive cybersecurity innovation and skills development across Africa.
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-12">
          <figure className="border border-border">
            <img src={poster.url} alt="HackSecure Innovation Challenge poster: 27–28 October 2026, The Galleria" width={1600} height={650} loading="lazy" className="w-full" />
            <figcaption className="border-t border-border p-3 font-mono text-xs text-muted-foreground">Official HackSecure 2026 event poster</figcaption>
          </figure>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Partners & sponsors</p>
          <div className="mt-4 grid grid-cols-2 border-l border-t border-border sm:grid-cols-3 lg:grid-cols-6">
            {sponsors.map((s) => (
              <div key={s} className={`border-b border-r border-border p-6 text-center font-display text-lg ${s === "Absa" ? "bg-primary text-primary-foreground" : ""}`}>{s}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">02 / My experience</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">From kickoff to trophy</h2>
          <ol className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
            {timeline.map((t) => (
              <li key={t.title} className="bg-card p-6">
                <p className="font-mono text-xs text-primary">{t.tag}</p>
                <h3 className="mt-3 font-display text-2xl">{t.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{t.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Day 1 · Our quiet corner</p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl">We found our own room — the floor outside.</h3>
              <p className="mt-4 text-muted-foreground">
                I'm very shy, so on the first day my partner and I left the busy main hacking room and set up just outside it. Laptops on our knees, backs against the wall, one shared charger — that quiet corner is where Inkanini RS485 really started coming together. 🫣
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {day1Photos.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full border border-border object-cover" />
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Day 2 · The exhibition floor</p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl">We walked the exhibition tables.</h3>
              <p className="mt-4 text-muted-foreground">
                On the second day we went around the exhibition tables to find out more about the companies exhibiting — what they actually work on and what they look for. Some of them even had gift bags for us, and <strong className="text-foreground">Absa</strong> gave us one of the best.
              </p>
              <ul className="mt-6 space-y-2 border-l-2 border-primary bg-background p-5 font-mono text-sm">
                {day2Swag.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-primary">●</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {day2Photos.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full border border-border object-cover" />
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Day 2 · The pitch</p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl">We were last on the list.</h3>
              <p className="mt-4 text-muted-foreground">
                Our group was the last one called up to present. Waiting was the hard part — the more teams that went ahead of us, the more nervous we got. But when it was finally our turn we told the story properly: the problem first, then the solution.
              </p>
              <p className="mt-4 text-muted-foreground">
                Before we knew it the time keeper announced that time was up and we weren't done — but the judges had already got the problem and the solution.
              </p>
            </div>
            <div>
              <div className="grid grid-cols-3 gap-3">
                {pitchPhotos.map((p) => (
                  <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full border border-border object-cover" />
                ))}
                <video
                  src={pitchVideo.url}
                  poster={pitchLectern.url}
                  controls
                  playsInline
                  preload="none"
                  className="aspect-[3/4] w-full border border-border bg-black object-cover"
                />
              </div>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                The pitch itself — our slide: “A valid Modbus command can still be unauthorised”
              </p>
            </div>
          </div>

          <div className="mt-16">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Day 2 · The announcement</p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">They called our name first.</h3>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
              <div className="space-y-4 text-muted-foreground">
                <p>
                  When the winners were announced and our name came up, we were so happy — and grateful that after all that hard work it actually paid off.
                </p>
                <p>
                  At a cybersecurity hackathon most people go for software cyber-attacks. We came in with something different: a build that bridges the gap between software and hardware. At some point we genuinely thought the judges might not understand it, and that it would be another failed project.
                </p>
                <p className="border-l-2 border-primary bg-background p-5 font-mono text-sm text-foreground">
                  They understood it.
                </p>
              </div>
              <div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <img src={winnersGroup.url} alt="Our team on stage with the first-place award board, with the organisers and other teams around us" loading="lazy" className="aspect-[16/9] w-full border border-border object-cover sm:col-span-2" />
                  <img src={winnersFirst.url} alt="Me and my partner holding the HackSecure 2026 first-place award board" loading="lazy" className="aspect-[3/4] w-full border border-border object-cover sm:row-span-2 sm:aspect-auto sm:h-full" />
                  <img src={winnersTeams.url} alt="The first-place and second-place teams standing together on stage holding their award boards" loading="lazy" className="aspect-[16/9] w-full border border-border object-cover sm:col-span-2" />
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  First place — the award board, and both winning teams on stage at the prize giving
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Day 3 · Back on campus</p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">We took the cheque to our lecturer.</h3>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The following day we went back on campus and took the cheque to our Embedded Systems lecturer.
                  Before the hackathon we had told him we were off to a cybersecurity event — one we ourselves had
                  doubts about — and he was the one who encouraged us to go.
                </p>
                <p>
                  So telling him we had won was a moment on its own. Laying the board and the prizes out on his desk
                  and seeing his reaction made the whole thing real: the hours on the floor outside the hacking room
                  had actually paid off.
                </p>
                <p className="border-l-2 border-primary bg-background p-5 font-mono text-sm text-foreground">
                  He told us to go. We went — and came back with the cheque.
                </p>
              </div>
              <div>
                <div className="space-y-3">
                  <img src={deskPrizes.url} alt="The HackSecure 2026 first-place award board and the prize haul — the Absa tumbler, the pen, the packaged t-shirt and the brochure — laid out on a desk in the lecturer's office" loading="lazy" className="aspect-[16/9] w-full border border-border object-cover" />
                  <div className="grid grid-cols-2 gap-3">
                    <img src={campusBoard.url} alt="Two of us holding the HackSecure 2026 first-place board outside the Dinokeng building at Tshwane University of Technology" loading="lazy" className="aspect-[3/4] w-full border border-border object-cover" />
                    <img src={campusBoardSolo.url} alt="One of us standing on the campus brick paving in front of the hedge, holding the first-place board" loading="lazy" className="aspect-[3/4] w-full border border-border object-cover" />
                  </div>
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  The cheque and the prize haul on his desk, then the board back on campus at Tshwane University of Technology
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="project" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">03 / The winning build</p>
          <div className="mt-6 border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3 font-mono text-xs text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
              <span className="h-2.5 w-2.5 rounded-full bg-chart-4" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="ml-3">~/project</span>
            </div>
            <div className="p-8">
              <h2 className="font-display text-4xl sm:text-5xl">{PROJECT.name}</h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">{PROJECT.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
                <LinkBtn href={PROJECT.liveUrl} label="View live app" primary />
                <LinkBtn href={PROJECT.simUrl} label="Try the simulation" />
                <LinkBtn href={PROJECT.repoUrl} label="View source code" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">04 / Gallery</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Moments from the floor</h2>
          {PHOTOS.length === 0 ? (
            <p className="mt-10 border border-dashed border-border p-10 text-center font-mono text-sm text-muted-foreground">&gt; photos uploading soon_</p>
          ) : (
            <div className={`mt-10 grid gap-4 ${PHOTOS.length > 1 ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
              {PHOTOS.map((p, i) => (
                <figure key={p.src} className="border border-border bg-background">
                  <img src={p.src} alt={p.caption} loading={i < 3 ? "eager" : "lazy"} className={`w-full ${PHOTOS.length > 1 ? "aspect-[4/3] object-cover" : ""}`} />
                  <figcaption className="p-3 font-mono text-xs text-muted-foreground">{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 font-mono text-xs text-muted-foreground">
          HackSecure Innovation Challenge · Africa Cybersecurity Indaba 2026
        </div>
      </footer>
    </main>
  );
}

function LinkBtn({ href, label, primary }: { href: string; label: string; primary?: boolean }) {
  const cls = primary
    ? "bg-primary text-primary-foreground hover:bg-primary/90"
    : "border border-border hover:border-primary hover:text-primary";
  if (!href) return <span className={`px-5 py-3 opacity-50 ${cls}`}>{label} · soon</span>;
  return <a href={href} target="_blank" rel="noreferrer" className={`px-5 py-3 transition-colors ${cls}`}>{label} →</a>;
}
