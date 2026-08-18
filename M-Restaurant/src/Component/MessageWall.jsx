import { useEffect, useRef, useState } from "react";

const defaultMessages = [
  {
    name: "James O.",
    text: "The food was absolutely delicious and the experience was wonderful.",
  },
  {
    name: "Priya K.",
    text: "Amazing North Indian flavours. Everything tasted fresh and authentic.",
  },
  {
    name: "Felicity T.",
    text: "Beautiful ambience, great food, and excellent service. Loved the experience.",
  },
  {
    name: "Tania N.",
    text: "A perfect place for dinner with family and friends. Will definitely visit again.",
  },
  {
    name: "Barbara.",
    text: "The presentation, taste, and hospitality were all excellent. Highly recommended.",
  },
  {
    name: "Benita C.",
    text: "One of the best dining experiences I've had in Muzaffarpur.",
  },
];

const MessageWall = () => {
  const scrollerRef = useRef(null);
  const inputRef = useRef(null);

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem("restaurantMessages");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn("Could not load saved messages:", error);
    }

    return defaultMessages;
  });

  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(4, defaultMessages.length - 1)
  );

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const [formError, setFormError] = useState(false);

  // ----------------------------------------
  // Save messages to localStorage
  // ----------------------------------------

  useEffect(() => {
    try {
      localStorage.setItem(
        "restaurantMessages",
        JSON.stringify(messages)
      );
    } catch (error) {
      console.error("Could not save message:", error);
    }
  }, [messages]);

  // ----------------------------------------
  // Scroll active message into center
  // ----------------------------------------

  const scrollToMessage = (index) => {
    const scroller = scrollerRef.current;

    if (!scroller) return;

    const entry = scroller.children[index];

    if (!entry) return;

    const target =
      entry.offsetLeft -
      scroller.clientWidth / 2 +
      entry.clientWidth / 2;

    scroller.scrollTo({
      left: target,
      behavior: "smooth",
    });
  };

  // ----------------------------------------
  // Select message
  // ----------------------------------------

  const setActive = (index, shouldScroll = true) => {
    if (index < 0 || index >= messages.length) return;

    setActiveIndex(index);

    if (shouldScroll) {
      scrollToMessage(index);
    }
  };

  // ----------------------------------------
  // Previous / Next
  // ----------------------------------------

  const step = (direction) => {
    const target = Math.max(
      0,
      Math.min(
        messages.length - 1,
        activeIndex + direction
      )
    );

    setActive(target);
  };

  // ----------------------------------------
  // Open form
  // ----------------------------------------

  const openForm = () => {
    setShowForm(true);
    setFormError(false);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  // ----------------------------------------
  // Close form
  // ----------------------------------------

  const closeForm = () => {
    setShowForm(false);
    setName("");
    setMessage("");
    setFormError(false);
  };

  // ----------------------------------------
  // Submit message
  // ----------------------------------------

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormError(true);
      return;
    }

    const newMessage = {
      name: trimmedName,
      text: trimmedMessage,
    };

    const updatedMessages = [
      ...messages,
      newMessage,
    ];

    setMessages(updatedMessages);

    const newIndex = updatedMessages.length - 1;

    setActiveIndex(newIndex);

    setShowForm(false);

    setName("");
    setMessage("");
    setFormError(false);

    // Wait for React to render new entry
    setTimeout(() => {
      scrollToMessage(newIndex);
    }, 0);
  };

  // ----------------------------------------
  // Find closest message to center
  // ----------------------------------------

  const findClosestMessage = () => {
    const scroller = scrollerRef.current;

    if (!scroller) return activeIndex;

    const scrollerRect =
      scroller.getBoundingClientRect();

    const centerX =
      scrollerRect.left +
      scrollerRect.width / 2;

    let closestIndex = activeIndex;
    let closestDistance = Infinity;

    Array.from(scroller.children).forEach(
      (entry, index) => {
        const rect =
          entry.getBoundingClientRect();

        const entryCenter =
          rect.left + rect.width / 2;

        const distance = Math.abs(
          entryCenter - centerX
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      }
    );

    return closestIndex;
  };

  // ----------------------------------------
  // Detect scrolling
  // ----------------------------------------

  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) return;

    let timeout;

    const handleScroll = () => {
      clearTimeout(timeout);

      timeout = setTimeout(() => {
        const nearest = findClosestMessage();

        if (nearest !== activeIndex) {
          setActiveIndex(nearest);
        }
      }, 40);
    };

    scroller.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      clearTimeout(timeout);

      scroller.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, [activeIndex]);

  // ----------------------------------------
  // Center initial message
  // ----------------------------------------

  useEffect(() => {
    requestAnimationFrame(() => {
      scrollToMessage(activeIndex);
    });
  }, []);

  return (
    <section
      aria-label="Messages from people"
      className="
        mx-auto
        max-w-[1400px]
        overflow-x-hidden
        px-[clamp(1.25rem,5vw,3rem)]
        pb-[clamp(3rem,6vw,5rem)]
        pt-[clamp(1.5rem,4vw,3rem)]
        text-[#16150f]
      "
    >

      {/* =====================================
          SENDER ROW
      ===================================== */}

      <div
        className="
          relative
          flex
          items-center
          border-b
          border-[#e3ded2]
          pb-6
        "
      >

        {/* Previous */}
        <button
          type="button"
          aria-label="Scroll to previous messages"
          onClick={() => step(-1)}
          className="
            z-10
            flex
            h-[30px]
            w-[30px]
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-[#e3ded2]
            bg-[#f5f4f1]
            transition
            hover:border-[#16150f]
            max-[900px]:hidden
          "
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
          >
            <path
              d="M15 4 L7 12 L15 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Messages */}
        <div
          ref={scrollerRef}
          className="
            flex
            flex-1
            gap-[3.5rem]
            overflow-x-auto
            px-2
            py-1
            [scrollbar-width:none]
            scroll-smooth
            max-[900px]:gap-[2.25rem]
            max-[600px]:gap-5
            [&::-webkit-scrollbar]:hidden
          "
        >

          {messages.map((item, index) => {
            const isActive =
              index === activeIndex;

            const number = String(index + 1).padStart(
              3,
              "0"
            );

            return (
              <button
                key={`${item.name}-${index}`}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setActive(index)
                }
                className="
                  group
                  flex
                  shrink-0
                  cursor-pointer
                  items-start
                  gap-[0.65rem]
                  border-0
                  bg-transparent
                  py-1
                  text-left
                  text-inherit
                "
              >

                {/* Dot */}
                <span
                  className={`
                    mt-[5px]
                    h-[9px]
                    w-[9px]
                    min-w-[9px]
                    rounded-full
                    border-[1.5px]
                    transition
                    ${
                      isActive
                        ? "border-[#16150f] bg-[#16150f]"
                        : "border-[#a19c8f] bg-transparent"
                    }
                  `}
                />

                {/* Meta */}
                <span className="flex flex-col gap-[0.35rem] whitespace-nowrap">

                  {/* Number */}
                  <span
                    className={`
                      text-[0.72rem]
                      tracking-[0.02em]
                      transition
                      ${
                        isActive
                          ? "text-[#16150f]"
                          : "text-[#a19c8f]"
                      }
                    `}
                  >
                    m// {number}
                  </span>

                  {/* Name */}
                  <span
                    className={`
                      relative
                      inline-block
                      pb-[0.55rem]
                      text-[0.95rem]
                      transition
                      max-[600px]:text-[0.85rem]
                      ${
                        isActive
                          ? "font-semibold text-[#16150f]"
                          : "font-medium text-[#a19c8f]"
                      }
                    `}
                  >
                    {item.name}

                    {/* Squiggle */}
                    <svg
                      viewBox="0 0 120 14"
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[10px] w-full overflow-visible"
                    >
                      <path
                        d="M2 8 Q 16 2 30 8 T 58 8 T 86 8 T 114 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        className={`
                          transition-all
                          duration-[450ms]
                          ${
                            isActive
                              ? "text-[#16150f]"
                              : "text-transparent"
                          }
                        `}
                      />
                    </svg>
                  </span>
                </span>
              </button>
            );
          })}

        </div>

        {/* Next */}
        <button
          type="button"
          aria-label="Scroll to next messages"
          onClick={() => step(1)}
          className="
            z-10
            flex
            h-[30px]
            w-[30px]
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-[#e3ded2]
            bg-[#f5f4f1]
            transition
            hover:border-[#16150f]
            max-[900px]:hidden
          "
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
          >
            <path
              d="M9 4 L17 12 L9 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

      </div>

      {/* =====================================
          BIG QUOTE
      ===================================== */}

      <div
        className="
          flex
          justify-center
          px-0
          py-[clamp(2rem,6vw,3.5rem)]
          pt-[clamp(2.5rem,8vw,5.5rem)]
        "
      >
        <p
          className="
            m-0
            max-w-[62ch]
            text-center
            font-['Sora']
            text-[clamp(1.5rem,4.4vw,3.2rem)]
            font-extrabold
            uppercase
            leading-[1.14]
            tracking-[-0.01em]
          "
        >
          {messages[activeIndex]?.text}
        </p>
      </div>

      {/* =====================================
          CTA
      ===================================== */}

      <div
        className="
          flex
          flex-col
          items-center
          gap-[0.9rem]
          text-center
        "
      >

        {!showForm ? (
          <div
            className="
              flex
              flex-col
              items-center
              gap-[0.9rem]
            "
          >

            <button
              type="button"
              onClick={openForm}
              className="
                rounded-full
                border-0
                bg-[#16150f]
                px-7
                py-[0.85rem]
                text-[0.75rem]
                font-semibold
                uppercase
                tracking-[0.06em]
                text-[#f5f4f1]
                transition
                hover:-translate-y-px
                hover:opacity-90
              "
            >
              Send your own message
            </button>

            <p
              className="
                m-0
                max-w-[22ch]
                text-[0.8rem]
                italic
                leading-[1.4]
                text-[#a19c8f]
              "
            >
              Sometimes it's the smallest actions
              that can make the biggest impact.
            </p>

          </div>
        ) : (

          /* =====================================
             FORM
          ===================================== */

          <form
            onSubmit={handleSubmit}
            className="
              flex
              w-full
              max-w-[480px]
              flex-col
              gap-[1.1rem]
              rounded-[18px]
              border
              border-[#e3ded2]
              bg-white
              p-[clamp(1.25rem,4vw,1.75rem)]
              text-left
            "
          >

            {/* Name */}
            <div className="flex flex-col gap-[0.4rem]">

              <label
                htmlFor="fieldName"
                className="
                  text-[0.72rem]
                  uppercase
                  tracking-[0.04em]
                  text-[#a19c8f]
                "
              >
                Your name
              </label>

              <input
                ref={inputRef}
                id="fieldName"
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                autoComplete="name"
                placeholder="e.g. Alex R."
                className="
                  rounded-[10px]
                  border
                  border-[#e3ded2]
                  bg-[#f5f4f1]
                  px-[0.8rem]
                  py-[0.65rem]
                  text-[0.95rem]
                  text-[#16150f]
                  outline-none
                  focus:border-[#16150f]
                "
              />

            </div>

            {/* Message */}
            <div className="flex flex-col gap-[0.4rem]">

              <label
                htmlFor="fieldMessage"
                className="
                  text-[0.72rem]
                  uppercase
                  tracking-[0.04em]
                  text-[#a19c8f]
                "
              >
                Your message
              </label>

              <textarea
                id="fieldMessage"
                rows="3"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                placeholder="Tell us what stood out to you..."
                className="
                  resize-y
                  rounded-[10px]
                  border
                  border-[#e3ded2]
                  bg-[#f5f4f1]
                  px-[0.8rem]
                  py-[0.65rem]
                  text-[0.95rem]
                  text-[#16150f]
                  outline-none
                  focus:border-[#16150f]
                "
              />

            </div>

            {/* Error */}
            {formError && (
              <p
                role="alert"
                className="
                  m-[-0.4rem_0_0]
                  text-[0.78rem]
                  text-[#b3402f]
                "
              >
                Please fill in both your name and
                a message before posting.
              </p>
            )}

            {/* Actions */}
            <div
              className="
                flex
                items-center
                gap-3
                max-[600px]:flex-col-reverse
                max-[600px]:items-stretch
              "
            >

              <button
                type="submit"
                className="
                  rounded-full
                  border-0
                  bg-[#16150f]
                  px-7
                  py-[0.85rem]
                  text-[0.75rem]
                  font-semibold
                  uppercase
                  tracking-[0.06em]
                  text-[#f5f4f1]
                  transition
                  hover:-translate-y-px
                  hover:opacity-90
                  max-[600px]:w-full
                "
              >
                Post message
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="
                  bg-transparent
                  px-2
                  py-2
                  text-[0.8rem]
                  text-[#a19c8f]
                  underline
                  transition
                  hover:text-[#16150f]
                "
              >
                Cancel
              </button>

            </div>

          </form>
        )}

      </div>
    </section>
  );
};

export default MessageWall;