"use client";

import { useEffect } from "react";

/**
 * Loads external font CSS asynchronously so it never blocks the browser's
 * page-load indicator (tab spinner). Without this, <link> tags in <head>
 * for fonts.googleapis.com and api.fontshare.com are render-blocking and
 * keep the spinner active even after all content is visible.
 */
export function FontLoader() {
  useEffect(() => {
    const urls = [
      "https://fonts.googleapis.com/css2?family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&family=Epilogue:wght@400;500;700&display=swap",
      "https://api.fontshare.com/v2/css?f[]=clash-display@600&display=swap",
    ];

    urls.forEach((href) => {
      // Avoid adding duplicates on hot-reload
      if (document.querySelector(`link[href="${href}"]`)) return;

      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    });
  }, []);

  return null;
}
