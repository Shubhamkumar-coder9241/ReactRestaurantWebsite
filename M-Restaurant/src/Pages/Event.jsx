import { useEffect, useState } from "react";
import EventCards from "../Component/EventCards";

const events = [
  {
    image:
      "https://plus.unsplash.com/premium_photo-1681830630610-9f26c9729b75?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fGV2ZW50c3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Private Dining",
    title: "Gather Around",
    description:
      "An intimate dining experience crafted for unforgettable evenings.",
  },

  {
    image:
      "https://images.unsplash.com/photo-1664076710651-1c971052f929?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGV2ZW50c3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Wedding Celebration",
    title: "Celebrate Together",
    description:
      "Beautiful food, warm hospitality, and memorable moments for your special day.",
  },

  {
    image:
      "https://images.unsplash.com/photo-1549342902-be005322599a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTZ8fGV2ZW50c3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Corporate Events",
    title: "Meet. Dine. Connect.",
    description:
      "A refined setting designed for meaningful conversations and memorable gatherings.",
  },

  {
    image:
      "https://plus.unsplash.com/premium_photo-1719066378193-6ad7d3966a0d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTN8fGV2ZW50c3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Live Experiences",
    title: "An Evening To Remember",
    description:
      "Great food, music, and an atmosphere made for unforgettable nights.",
  },
];

const Event = () => {
  const [currentEvent, setCurrentEvent] = useState(0);
  const [imageVisible, setImageVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade image out
      setImageVisible(false);

      // Wait for fade-out
      setTimeout(() => {
        setCurrentEvent((prev) => {
          if (prev >= events.length - 1) {
            return 0;
          }

          return prev + 1;
        });

        // Fade image in
        setImageVisible(true);
      }, 400);
    }, 4000);

    // Important: cleanup interval when component unmounts
    return () => {
      clearInterval(interval);
    };
  }, []);

  const event = events[currentEvent];

  return (
   <>
    <section
      id="eventHero"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {/* ================= BACKGROUND IMAGE ================= */}

      <div className="absolute inset-0">
        <img
          id="eventImage"
          src={event.image}
          alt={event.title}
          className={`
            h-full
            w-full
            object-cover
            transition-opacity
            duration-700
            ${imageVisible ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* ================= CONTENT ================= */}

      <div
        className="
          relative
          z-10
          flex
          min-h-screen
          items-end
          px-6
          py-12
          sm:px-10
          md:px-16
          lg:px-20
          xl:px-24
        "
      >
        <div className="max-w-3xl">

          {/* Category */}
          <p
            id="eventCategory"
            className="
              mb-4
              text-xs
              uppercase
              tracking-[0.35em]
              text-white/70
            "
          >
            {event.category}
          </p>

          {/* Title */}
          <h1
            id="eventTitle"
            className="
              text-5xl
              font-semibold
              leading-[0.9]
              tracking-tight
              sm:text-7xl
              md:text-8xl
              lg:text-9xl
            "
          >
            {event.title}
          </h1>

          {/* Description */}
          <p
            id="eventDescription"
            className="
              mt-6
              max-w-lg
              text-sm
              leading-6
              text-white/75
              sm:text-base
            "
          >
            {event.description}
          </p>

          {/* Button + Number */}
          <div className="mt-8 flex items-center gap-6">

            <button
              type="button"
              className="
                border
                border-white/40
                px-6
                py-3
                text-xs
                uppercase
                tracking-[0.2em]
                transition
                hover:bg-white
                hover:text-black
              "
            >
              Explore Event
            </button>

            <span
              id="eventNumber"
              className="
                text-xs
                tracking-widest
                text-white/50
              "
            >
              {String(currentEvent + 1).padStart(2, "0")} /{" "}
              {String(events.length).padStart(2, "0")}
            </span>

          </div>
        </div>
      </div>
    </section>
    <EventCards/>
    </>
  );
};

export default Event;