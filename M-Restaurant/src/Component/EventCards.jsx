import { Link } from "react-router-dom";

const eventsbox = [
  {
    image:
      "/images/WhatsApp Image 2026-08-10 at 8.38.32 AM (1).jpeg",
    category: "Private Dining",
    title: "An Evening Together",
    description:
      "An intimate dining experience surrounded by great food and warm hospitality.",
  },

  {
    image:
      "/images/WhatsApp Image 2026-08-10 at 8.38.34 AM (2).jpeg",
    category: "Wedding",
    title: "Celebrate Love",
    description:
      "Make your special day memorable with beautiful food and unforgettable moments.",
  },

  {
    image:
      "/images/WhatsApp Image 2026-08-10 at 8.38.40 AM.jpeg",
    category: "Corporate",
    title: "Meet & Connect",
    description:
      "A refined space for meetings, conversations, celebrations, and team gatherings.",
  },

  {
    image:
      "/images/WhatsApp Image 2026-08-10 at 8.38.37 AM.jpeg",
    category: "Live Events",
    title: "Nights To Remember",
    description:
      "Great food, music, and an atmosphere designed for memorable evenings.",
  },

  {
    image:
      "/images/WhatsApp Image 2026-08-10 at 8.38.34 AM.jpeg",
    category: "Birthday",
    title: "Make A Wish",
    description:
      "Bring your loved ones together and celebrate another beautiful year.",
  },

  {
    image: "/images/event.webp",
    category: "Special Events",
    title: "Something Special",
    description:
      "Unique experiences created around good food, good people, and good moments.",
  },
];

const EventCards = () => {
  return (
    <section
      className="
        border-t-2
        border-black
        bg-white
        px-6
        py-20
        text-black
        sm:px-8
        md:px-12
        lg:px-20
        xl:px-24
      "
    >
      {/* ================= HEADING ================= */}

      <div className="group mb-12 cursor-default">

        <p
          className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-zinc-500
            transition-all
            duration-300
            group-hover:tracking-[0.4em]
            group-hover:text-zinc-700
          "
        >
          Our Events
        </p>

        <h2
          className="
            mt-3
            text-5xl
            font-semibold
            tracking-tight
            md:text-7xl
          "
        >
          Moments worth{" "}

          <span
            className="
              relative
              inline-block
              font-light
              italic
              transition-colors
              duration-300
              group-hover:text-zinc-500
            "
          >
            celebrating.

            {/* Underline */}
            <span
              className="
                absolute
                -bottom-1
                left-0
                h-[2px]
                w-full
                origin-left
                scale-x-0
                bg-zinc-900
                transition-transform
                duration-500
                ease-out
                group-hover:scale-x-100
              "
            />
          </span>
        </h2>

      </div>

      {/* ================= EVENT CARDS ================= */}

      <div
        id="eventsContainerr"
        className="
          grid
          grid-cols-1
          gap-8
          md:grid-cols-3
        "
      >
        {eventsbox.map((event, index) => (
          <article
            key={event.title}
            className="
              group
              flex
              flex-col
              overflow-hidden
              rounded-3xl
              border-2
              border-white
              bg-red-50
            "
          >

            {/* ================= IMAGE ================= */}

            <div
              className="
                relative
                aspect-[16/10]
                overflow-hidden
              "
            >
              <img
                src={event.image}
                alt={event.title}
                className="
                  h-full
                  w-full
                  object-cover
                  transition
                  duration-700
                  ease-out
                  group-hover:scale-105
                "
              />

              {/* Dark Overlay */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/60
                  to-transparent
                "
              />

              {/* Category */}
              <span
                className="
                  absolute
                  left-6
                  top-6
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-white/70
                "
              >
                {event.category}
              </span>

              {/* Number */}
              <span
                className="
                  absolute
                  bottom-5
                  right-6
                  text-xs
                  tracking-[0.2em]
                  text-white/60
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* ================= CONTENT ================= */}

            <div
              className="
                flex
                flex-1
                flex-col
                p-6
                md:p-7
              "
            >
              <h3
                className="
                  text-2xl
                  font-medium
                  tracking-tight
                  md:text-3xl
                "
              >
                {event.title}
              </h3>

              <p
                className="
                  mt-3
                  max-w-lg
                  text-sm
                  leading-6
                  text-zinc-400
                "
              >
                {event.description}
              </p>

              {/* ================= BOOK BUTTON ================= */}

              <a
                href="tel:+919241296570"
                className="
                  mt-8
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-white/20
                  px-5
                  py-4
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  transition
                  duration-300
                  hover:bg-red-400
                  hover:text-black
                "
              >
                <span>
                  Book Your Event
                </span>

                <span className="text-lg">
                  ↗
                </span>
              </a>
            </div>

          </article>
        ))}
      </div>
    </section>
  );
};

export default EventCards;