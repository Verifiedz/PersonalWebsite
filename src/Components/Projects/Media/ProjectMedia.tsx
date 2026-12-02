import type { Project } from "@/types";
import ImageCarousel from "./ImageCarousel";
import ProjectVideoPlayer from "./ProjectVideoPlayer";

/**
 * Optional media block for a project detail page: a demo video and/or a
 * stacked-card image gallery. Renders nothing for projects that have neither,
 * so any project can opt in just by adding `video` / `gallery` to its JSON.
 */
export default function ProjectMedia({ project }: { project: Project }) {
  const hasVideo = Boolean(project.video?.url);
  const hasGallery = Boolean(project.gallery && project.gallery.length > 0);
  if (!hasVideo && !hasGallery) return null;

  return (
    <>
      {hasVideo && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-primary">Demo</h2>
          <div className="mt-4">
            <ProjectVideoPlayer video={project.video!} />
          </div>
        </section>
      )}

      {/* Gallery breaks out of the narrow text column so more of the wheel shows. */}
      {hasGallery && (
        <section className="mt-14 sm:-mx-10 lg:-mx-32">
          <h2 className="text-xl font-semibold text-primary">
            Screenshots &amp; Diagrams
          </h2>
          <div className="mt-6">
            <ImageCarousel images={project.gallery!} />
          </div>
        </section>
      )}
    </>
  );
}
