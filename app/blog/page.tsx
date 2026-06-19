import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const posts = [
  {
    title: "Building Interfaces That Feel Fast",
    excerpt:
      "Notes on motion, layout stability, and the small details that make product UI feel calm under pressure.",
    date: "June 2026",
    category: "Frontend",
  },
  {
    title: "What I Learned Shipping Portfolio V1",
    excerpt:
      "A short reflection on structure, visual systems, and keeping a personal site maintainable.",
    date: "May 2026",
    category: "Process",
  },
  {
    title: "FullStack Internship Notes",
    excerpt:
      "Practical lessons from working across frontend, backend, and product constraints in a real team.",
    date: "May 2026",
    category: "Career",
  },
];

function ArrowOutwardIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="square" d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-[1440px] px-margin-mobile pb-section-gap pt-36 md:px-margin-desktop md:pt-44">
        <section className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mb-4 font-label-mono text-label-mono uppercase text-surface-tint">
              /Writing
            </p>
            <h1 className="font-display-xl-mobile text-[72px] font-bold leading-[0.9] md:font-display-xl md:text-[156px]">
              Blog
            </h1>
          </div>
          <p className="max-w-[520px] font-body-lg text-body-lg text-surface-tint md:justify-self-end">
            Thoughts on frontend development, fullstack learning, product
            craft, and the work behind building better web experiences.
          </p>
        </section>

        <section className="border-t border-primary">
          {posts.map((post) => (
            <article
              className="grid grid-cols-1 gap-6 border-b border-primary px-4 py-8 transition-colors hover:bg-surface-container-low md:grid-cols-[0.7fr_1.3fr_auto] md:items-center"
              key={post.title}
            >
              <div className="font-label-mono text-label-mono text-surface-tint">
                <p>{post.date}</p>
                <p>{post.category}</p>
              </div>

              <div>
                <h2 className="mb-3 font-body-lg text-body-lg font-bold">
                  {post.title}
                </h2>
                <p className="max-w-[640px] font-body-md text-body-md text-surface-tint">
                  {post.excerpt}
                </p>
              </div>

              <Link
                aria-label={`Read ${post.title}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary transition-colors hover:bg-[#f2d20a]"
                href="/blog"
              >
                <ArrowOutwardIcon />
              </Link>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
