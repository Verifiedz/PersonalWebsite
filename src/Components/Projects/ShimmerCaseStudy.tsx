import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import type { GalleryImage, ProjectVideo } from "@/types";
import ImageCarousel from "@/Components/Projects/Media/ImageCarousel";
import ProjectVideoPlayer from "@/Components/Projects/Media/ProjectVideoPlayer";
import caseStudy from "@/data/shimmer-casestudy.json";

/** One named demo clip: its own heading (e.g. "Records & fetchers") plus a ProjectVideo. */
interface DemoVideo extends ProjectVideo {
  heading: string;
}

interface ShimmerCaseStudyData {
  title: string;
  tagline: string;
  status: string;
  tags: string[];
  overview: string[];
  architectureNotes: string[];
  testing: { summary: string; image: string | null };
  aiWorkflow: string[];
  gallery: GalleryImage[];
  /** Short, per-feature demo clips rather than one long video — add as many as you like. */
  videos: DemoVideo[];
}

const data = caseStudy as ShimmerCaseStudyData;

/**
 * Private, unlisted case-study page for Shimmer.
 *
 * Deliberately NOT a route driven by projects.json: it is wired directly in
 * App.tsx at an unguessable path, so it never appears in the public Projects
 * grid, the navbar, or any sitemap. Reachable only by someone who has the
 * exact URL. Closed-source, so there is no "View Code" link here — ever.
 *
 * Reuses the same gallery/video building blocks as the public project pages
 * (ImageCarousel, ProjectVideoPlayer) so it looks and feels consistent with
 * the rest of the site, but is laid out from its own data file
 * (shimmer-casestudy.json) rather than the shared Project type, since this
 * page needs sections — a testing/CI proof and an "how I work with AI" note
 * — that no public project page has or needs.
 */
export default function ShimmerCaseStudy() {
  // index.html is shared across every route in this SPA, so a per-route
  // robots directive has to be injected here rather than in the static HTML.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const hasVideos = data.videos.length > 0;
  const hasTestImage = Boolean(data.testing.image);

  return (
    <article className="bg-zinc-950">
      <div className="container max-w-4xl py-28">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-3">
          <Link to="/#shimmer">
            <ArrowLeft /> Back
          </Link>
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
              <span className="text-gold">{data.title}</span>
            </h1>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8860B]/50 bg-white/5 px-3 py-1 text-xs font-medium text-gold">
              <span className="h-2 w-2 rounded-full bg-[#B8860B] animate-gold-pulse" />
              {data.status}
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {data.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {data.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Overview */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-primary">Overview</h2>
            {data.overview.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </section>

          {/* Demo clips — one short video per feature rather than one long one */}
          {hasVideos && (
            <section className="mt-10 space-y-10">
              <h2 className="text-xl font-semibold text-primary">Demos</h2>
              {data.videos.map((video) => (
                <div key={video.url}>
                  <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    {video.heading}
                  </h3>
                  <ProjectVideoPlayer video={video} />
                </div>
              ))}
            </section>
          )}

          {/* Screenshot gallery */}
          <section className="mt-14 sm:-mx-10 lg:-mx-32">
            <h2 className="text-xl font-semibold text-primary">
              Screenshots &amp; Architecture
            </h2>
            <div className="mt-6">
              <ImageCarousel images={data.gallery} />
            </div>
          </section>

          {/* Architecture */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-primary">
              Architecture Notes
            </h2>
            <ul className="mt-3 space-y-3">
              {data.architectureNotes.map((note) => (
                <li
                  key={note.slice(0, 40)}
                  className="flex gap-3 leading-relaxed text-muted-foreground"
                >
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {note}
                </li>
              ))}
            </ul>
          </section>

          {/* Testing / CI proof */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-primary">
              Test Suite
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {data.testing.summary}
            </p>
            {hasTestImage && (
              <div className="mt-5 overflow-hidden rounded-xl border border-border shadow-gold-lg">
                <img
                  src={data.testing.image!}
                  alt="Test suite passing"
                  className="w-full object-cover"
                  loading="lazy"
                />
              </div>
            )}
          </section>

          {/* How I work with AI */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-primary">
              How I Work With AI
            </h2>
            {data.aiWorkflow.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </section>

          <p className="mt-14 text-sm text-muted-foreground">
            Shimmer is closed-source, so there's no repository link here — happy
            to walk through the code directly.
          </p>
        </motion.div>
      </div>
    </article>
  );
}
