import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";

interface Shot {
  src: string;
  alt: string;
}

interface Sample {
  title: string;
  stack: string[];
  description: string;
  shots: Shot[];
}

const base = "/images/projects/work-samples";

const samples: Sample[] = [
  {
    title: "Ticketing Application",
    stack: ["Angular", "C#", ".NET", "SQL Server"],
    description:
      "An internal ticketing app: create, view, export and bulk-delete tickets, with priority and status badges. Angular front end on a C#/.NET API.",
    shots: [
      { src: `${base}/ticketing.webp`, alt: "Manage Tickets page of the ticketing application" },
    ],
  },
  {
    title: "TelHab",
    stack: ["React", "Node.js"],
    description:
      "Mobile screens from a physiotherapy app built at the TMU Innovation Boost Zone: guided exercises, wearable pairing, an automatic progress report, and sending it to the physiotherapist. React front end on a Node.js back end.",
    shots: [1, 2, 3, 4].map((n) => ({
      src: `${base}/telhab-${n}.webp`,
      alt: `TelHab app screen ${n}`,
    })),
  },
];

/**
 * Private, unlisted page of work samples (ticketing app + TelHab screenshots).
 * Same approach as ShimmerCaseStudy: routed directly in App.tsx at an
 * unguessable path, not in projects.json, noindex. Share the exact URL only.
 */
export default function WorkSamples() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <article className="bg-zinc-950">
      <div className="container max-w-4xl py-28">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-3">
          <Link to="/">
            <ArrowLeft /> Back
          </Link>
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
            <span className="text-gold">Work Samples</span>
          </h1>

          {samples.map((s) => (
            <section key={s.title} className="mt-12">
              <h2 className="text-xl font-semibold text-primary">{s.title}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.stack.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <div
                className={
                  s.shots.length > 1
                    ? "mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
                    : "mt-6"
                }
              >
                {s.shots.map((shot) => (
                  <div
                    key={shot.src}
                    className="overflow-hidden rounded-xl border border-border shadow-gold-lg"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </div>
    </article>
  );
}
