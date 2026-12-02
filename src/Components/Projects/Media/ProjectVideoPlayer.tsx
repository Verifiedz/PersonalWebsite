import type { ProjectVideo } from "@/types";

/** Pulls the video id out of the common YouTube URL shapes. */
function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.hostname.endsWith("youtube.com") || u.hostname.endsWith("youtube-nocookie.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/);
      return m ? m[1] : null;
    }
  } catch {
    /* relative path → treated as a file below */
  }
  return null;
}

/**
 * Responsive 16:9 demo video. Works with unlisted YouTube links (privacy
 * -enhanced embed) or a self-hosted mp4/webm under /public.
 */
export default function ProjectVideoPlayer({ video }: { video: ProjectVideo }) {
  const youTubeId = getYouTubeId(video.url);
  const title = video.title ?? "Project demo video";

  return (
    <div className="glass-gold overflow-hidden rounded-xl shadow-gold-lg">
      <div className="aspect-video w-full bg-black">
        {youTubeId ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youTubeId}?rel=0`}
            title={title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <video
            className="h-full w-full"
            src={video.url}
            poster={video.poster}
            title={title}
            controls
            playsInline
            preload="metadata"
          />
        )}
      </div>
    </div>
  );
}
