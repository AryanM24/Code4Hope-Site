"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import LoadingScreen from "./loading-screen";
import SmoothScroll from "./smooth-scroll";

// The page is always rendered (and server-rendered), so its content is in the
// HTML for visitors and crawlers. The loading screen is a brief overlay on the
// very first load that fades itself out with CSS and is then removed. Client
// navigations never show it again because this provider lives in the root
// layout and keeps its state.
export default function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [showOverlay, setShowOverlay] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {children}
      {showOverlay && <LoadingScreen onDone={() => setShowOverlay(false)} />}
    </MotionConfig>
  );
}
