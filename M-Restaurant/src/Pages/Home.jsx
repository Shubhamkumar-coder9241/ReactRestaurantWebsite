import MessageWall from "../Component/MessageWall";
import Navbar from "../Component/Navbar/Navbar"
import VideoSection from "../Component/Videosection";


const Home = () => {
  return (
   <div>   
    <Navbar/>
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div className="hero-image absolute inset-0 h-full w-full">
        <img
          src="YOUR_IMAGE_URL"
          alt="Restaurant interior"
          className="h-full w-full scale-110 object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <div className="hero-content text-center text-white">

          {/* Small Text */}
          <p className="hero-small mb-5 text-xs uppercase tracking-[0.45em] opacity-80">
            Fine Dining · Private Events
          </p>

          {/* Title */}
          <h1 className="hero-title text-[18vw] font-semibold uppercase leading-[0.75] tracking-[-0.06em]">
            RREAMSO
          </h1>

          {/* Description */}
          <p className="hero-description mx-auto mt-8 max-w-md text-sm leading-relaxed text-white/80 md:text-base">
            Memorable celebrations, exquisite flavors, and spaces made for
            every occasion.
          </p>

          {/* Booking Button */}
          <a
            href="tel:+919241296570"
            className="
              hero-btn mt-8 inline-flex items-center gap-3
              rounded-full
              border border-white/40
              bg-white
              px-7 py-3.5
              text-sm font-medium text-black
              transition-all duration-300
              hover:bg-transparent
              hover:text-white
            "
          >
            Book an Event

            <span className="text-lg leading-none">
              ↗
            </span>
          </a>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/60">
        <div className="flex flex-col items-center gap-2">

          <span className="text-[9px] uppercase tracking-[0.3em]">
            Scroll
          </span>

          <span className="h-10 w-px bg-white/40"></span>

        </div>
      </div>
    </section>
    <VideoSection/>
    <MessageWall/>
    </div>
 
  );
};

export default Home;