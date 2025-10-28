import React from "react";

/**
 * VideoPlayer Component
 * ---------------------------------------
 * Embeds a responsive YouTube video iframe using the supplied videoId.
 *
 * Props:
 * - videoId (string): YouTube video ID to embed
 * ---------------------------------------
 */
export const VideoPlayer = ({
  videoId = "E7yGLTrj64E",
}: {
  videoId?: string;
}) => (
  <div className="aspect-video w-full">
    <iframe
      className="h-full w-full rounded-lg"
      src={`https://www.youtube.com/embed/${videoId}`}
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </div>
);
