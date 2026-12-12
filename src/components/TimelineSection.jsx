import { motion } from "framer-motion";
import { Clock, Heart } from "lucide-react";
import { TIMELINE_EVENTS } from "../data/memoriesData";

export function TimelineSection({ onOpenTimelinePhoto }) {
  return (
    <section id="timeline" className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Clock className="h-3.5 w-3.5" />
          <span>Our Friendship Journey</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Look How Far We've Come.
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Every chapter, every detour, every unscripted laugh that brought us right here.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical glowing red & white thread */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-5 w-0.5 bg-gradient-to-b from-red-200 via-red-500 to-rose-300 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-10 md:space-y-14">
          {TIMELINE_EVENTS.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="relative flex flex-col gap-5 pl-14 md:grid md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
              >
                {/* Timeline Ruby Heart Node */}
                <div className="absolute top-6 left-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-md shadow-red-200 md:top-1/2 md:left-1/2 md:-translate-y-1/2">
                  <Heart className="h-3.5 w-3.5 fill-white" />
                </div>

                {/* Card content */}
                <div
                  className={`${
                    isLeft ? "md:pr-6 md:text-right" : "md:col-start-2 md:pl-6"
                  }`}
                >
                  <div className="group rounded-3xl border border-red-200/80 bg-white/90 p-5 shadow-lg shadow-red-100/50 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-6">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="rounded-full bg-red-50 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-red-600 uppercase border border-red-100">
                        {event.badge}
                      </span>
                      <span className="font-hand text-xl text-red-500">
                        {event.date}
                      </span>
                    </div>

                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#2D1219]">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B3A46]">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Photo Thumbnail */}
                <div
                  className={`${
                    isLeft
                      ? "md:col-start-2 md:pl-6"
                      : "md:col-start-1 md:row-start-1 md:pr-6"
                  }`}
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, rotate: isLeft ? 1.5 : -1.5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenTimelinePhoto(event)}
                    className={`w-full max-w-[260px] cursor-pointer overflow-hidden rounded-sm border border-red-100 bg-white p-2.5 pb-4 text-left polaroid-shadow transition ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-xs bg-red-50">
                      <img
                        src={event.photo}
                        alt={event.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="font-hand mt-2 text-center text-lg text-[#5A2935]">
                      {event.date} ♥
                    </p>
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
