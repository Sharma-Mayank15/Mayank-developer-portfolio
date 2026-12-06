"use client";

// Stories hold components (the layer illustrations), so they can't be passed as props from a
// server component. projects.jsx passes the project's `visual` key and the lookup happens here.
// Each project gets its own format so they don't all look alike:
//   cctv    → 3D exploded view (scroll-story.jsx, autoplaying; flat on phones)
//   rag     → video-style pipeline with captions (video-story.jsx)
//   traffic → video-style live simulation with captions (video-story.jsx)

import ScrollStory from "../scroll-story";
import VideoStory from "../video-story";
import guardian from "./guardian";
import { ragVideo, trafficVideo } from "./videos";

const STORIES = { cctv: guardian };
const VIDEOS = { rag: ragVideo, traffic: trafficVideo };

export default function ProjectStory({ visual }) {
  if (STORIES[visual]) return <ScrollStory story={STORIES[visual]} />;
  if (VIDEOS[visual]) return <VideoStory story={VIDEOS[visual]} />;
  return null;
}
