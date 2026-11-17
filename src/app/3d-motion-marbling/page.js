import Link from "next/link";

export const metadata = {
  title: "3D Motion Marbling | Holland Blumer",
  description:
    "A browser-based water marbling experiment combining MediaPipe, MANO, Python optimization, and ONNX.",
};

const sections = [
  {
    title: "Digital water marbling",
    body: "I was inspired by traditional water marbling and wanted to recreate the process digitally, using my hands to manipulate the paint. I started with MediaPipe for hand tracking, but wanted to work with more points than its 21 landmarks because the representation felt too skeletal.",
  },
  {
    title: "From landmarks to a full hand",
    body: "After researching ways to show a fuller hand, I landed on the MANO hand model developed by the Max Planck Institute, which has 778 vertices. I started experimenting with ways to map MediaPipe's 21 landmarks to the MANO model, eventually using Python optimization to fit the 3D hand to my movements.",
  },
  {
    title: "Moving beyond server requests",
    body: "Initially, I hosted the MANO model and optimization code on a Render backend. However, every hand movement required another server request, and even testing it myself overwhelmed the free tier. I began exploring a regression-based approach using ONNX to reduce the need for repeated Python optimization and make the interaction more efficient.",
  },
  {
    title: "Protected deployment",
    body: "I then moved toward Cloudflare, partly because I wanted password protection for the project. I also wanted to restrict access to the MANO model files so visitors couldn't freely download the underlying hand geometry.",
  },
];

export default function ThreeDMotionMarblingWriteup() {
  return (
    <main className="min-h-screen bg-[#F0EFEF] px-5 py-5 text-[#171717] sm:px-8 sm:py-8">
      <nav className="mx-auto flex w-full max-w-[1180px] items-center justify-between border-b border-black/15 pb-5">
        <Link href="/" className="text-xs font-semibold uppercase tracking-[0.12em] transition-opacity hover:opacity-55">
          Holland Blumer
        </Link>
        <Link href="/" className="text-xs font-semibold uppercase tracking-[0.12em] transition-opacity hover:opacity-55">
          Back to work
        </Link>
      </nav>

      <article className="mx-auto w-full max-w-[1180px] pb-24 pt-10 sm:pt-16">
        <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-black/50">
              Creative coding · Computer vision · WebGL
            </p>
            <h1 className="max-w-[900px] text-[clamp(3.25rem,9vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.07em]">
              3D Motion Marbling
            </h1>
          </div>
          <a
            href="https://3d-motion-marbling.hollandblumer.workers.dev/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full bg-black px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-black/70 lg:justify-self-end"
          >
            Open interactive project ↗
          </a>
        </header>

        <figure className="mt-12 overflow-hidden rounded-[1.5rem] bg-[#e4e3e3] sm:mt-16 sm:rounded-[2rem]">
          <img
            src="/optimized-posters/3d-motion-marbling.webp"
            alt="3D Motion Marbling hand-tracking experiment"
            className="block h-auto w-full"
          />
        </figure>

        <div className="mx-auto mt-14 grid max-w-[980px] gap-12 border-t border-black/15 pt-12 sm:mt-20 sm:pt-16 lg:grid-cols-[180px_minmax(0,1fr)]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
            About the project
          </p>
          <div className="grid gap-12 sm:gap-14">
            {sections.map((section) => (
              <section key={section.title} className="grid gap-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
                  {section.title}
                </h2>
                <p className="max-w-[760px] text-lg leading-8 sm:text-xl sm:leading-9">
                  {section.body}
                </p>
              </section>
            ))}
            <a
              href="https://3d-motion-marbling.hollandblumer.workers.dev/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-full bg-black px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-black/70"
            >
              Try 3D Motion Marbling ↗
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
