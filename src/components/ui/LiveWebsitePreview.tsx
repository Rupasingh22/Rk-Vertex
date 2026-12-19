import React, { useLayoutEffect, useRef, useState } from "react";
import { Globe } from "lucide-react";

const DESKTOP_PREVIEW_WIDTH = 1280;

interface LiveWebsitePreviewProps {
  url: string;
  title: string;
  fallbackImage?: string;
  fallbackIcon?: React.ReactNode;
  loading?: "eager" | "lazy";
  className?: string;
}

const LiveWebsitePreview: React.FC<LiveWebsitePreviewProps> = ({
  url,
  title,
  fallbackImage,
  fallbackIcon,
  loading = "lazy",
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.3);
  const [iframeHeight, setIframeHeight] = useState<number>(800);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [iframeError, setIframeError] = useState<boolean>(false);
  const [fallbackError, setFallbackError] = useState<boolean>(false);

  const isValidUrl = url.startsWith("https://") || url.startsWith("http://");

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const nextScale = width / DESKTOP_PREVIEW_WIDTH;
      setScale(nextScale);
      setIframeHeight(Math.ceil(height / nextScale));
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const showFallbackImage =
    Boolean(fallbackImage) && !fallbackError && (iframeError || !isValidUrl);

  const showLoadingFallback = !isLoaded && !iframeError && isValidUrl;

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      {/* Existing screenshot/image fallback if iframe embedding fails or URL is invalid */}
      {showFallbackImage && (
        <img
          src={fallbackImage}
          alt={`Live homepage preview of ${title}`}
          onError={() => setFallbackError(true)}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      )}

      {/* Subtle loading state (or fallback icon if both iframe and fallback image fail) */}
      {(showLoadingFallback ||
        ((iframeError || !isValidUrl) && (!fallbackImage || fallbackError))) && (
        <div className="absolute inset-0 flex items-center justify-center opacity-55 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none">
          {fallbackIcon ?? (
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 shadow-xs">
              <Globe className="w-6 h-6 animate-pulse" />
            </div>
          )}
        </div>
      )}

      {/* Live embedded homepage preview */}
      {isValidUrl && !iframeError && (
        <iframe
          src={url}
          title={`Live preview of ${title}`}
          loading={loading}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIframeError(true)}
          style={{
            width: `${DESKTOP_PREVIEW_WIDTH}px`,
            height: `${iframeHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-500 pointer-events-none ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};

export default LiveWebsitePreview;
