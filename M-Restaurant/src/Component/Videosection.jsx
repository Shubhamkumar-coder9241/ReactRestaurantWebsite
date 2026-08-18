import { useState } from "react";

const VideoSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const openVideo = () => {
    setIsVideoOpen(true);
  };

  const closeVideo = () => {
    setIsVideoOpen(false);
  };

  return (
    <section
      id="pageVideo"
      className="relative min-h-screen w-full overflow-hidden bg-white p-3 sm:p-4"
    >
      {/* ================= IMAGE LAYER ================= */}
      {!isVideoOpen && (
        <div
          id="mainbox"
          className="absolute inset-0 z-10 h-full w-full overflow-hidden p-4"
        >
          <img
            src="https://images.unsplash.com/photo-1578366859366-97e9e4d37f05?q=80&w=1170&auto=format&fit=crop"
            alt="Restaurant"
            className="h-full w-full object-cover"
          />

          {/* Play Button */}
          <button
            id="playBtn"
            onClick={openVideo}
            aria-label="Play video"
            className="
              absolute left-1/2 top-1/2
              flex h-20 w-20
              -translate-x-1/2 -translate-y-1/2
              items-center justify-center
              rounded-full
              bg-white/90
              shadow-lg
              transition
              hover:scale-110
            "
          >
            <span className="ml-1 text-2xl text-black">
              ▶
            </span>
          </button>
        </div>
      )}

      {/* ================= VIDEO LAYER ================= */}
      {isVideoOpen && (
        <div
          id="videoContainer"
          className="
            absolute inset-0 z-20
            h-full w-full
            bg-black
          "
        >
          <video
            id="video"
            className="h-full w-full object-contain p-4"
            controls
            autoPlay
          >
            <source
              src="https://files-support.com/static/la/fc/rhea/Cover/Rhea%20-%20cover_horizontal_low.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>

          {/* Close Button */}
          <button
            id="closeVideo"
            onClick={closeVideo}
            aria-label="Close video"
            className="
              absolute right-6 top-6 z-30
              flex h-12 w-12
              items-center justify-center
              rounded-full
              bg-white/90
              text-2xl text-black
              transition
              hover:scale-110
            "
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
};

export default VideoSection;