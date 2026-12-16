import React from "react";
import { WorldCollapseEventState } from "../utils/worldCollapseEvent";

interface WorldCollapseEventProps {
  event: WorldCollapseEventState;
}

const WorldCollapseEvent: React.FC<WorldCollapseEventProps> = ({ event }) => (
  <>
    <div className="collapse-event-artifacts" aria-hidden="true">
      {Array.from({ length: 7 }, (_, index) => (
        <span className="collapse-missing-texture" key={index} />
      ))}
    </div>
    <section
      className={`collapse-event-banner collapse-event-banner--${event.phase} mx-4 mb-8 rounded-2xl border px-5 py-4 shadow-lg sm:mx-6 lg:mx-auto lg:max-w-7xl`}
      aria-labelledby="collapse-event-title"
      aria-live="polite"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-bold tracking-widest">
            <span>COMMUNITY EVENT</span>
            <span aria-hidden="true">/</span>
            <span>{event.dayLabel}</span>
          </div>
          <h2 id="collapse-event-title" className="text-lg font-black sm:text-xl">
            냥식타 세계의 멸망
          </h2>
          <p className="mt-1 text-sm leading-relaxed">{event.message}</p>
        </div>
        <div className="shrink-0 rounded-xl border border-current/20 px-3 py-2 text-xs font-bold uppercase tracking-wide">
          SYSTEM STATUS: {event.phase}
        </div>
      </div>

      {event.cpuLoad !== null && (
        <div className="mt-4 border-t border-current/15 pt-3">
          <div className="mb-1 flex items-center justify-between gap-3 text-xs font-bold">
            <label htmlFor="collapse-cpu-meter">가상 CPU 부하 · 이벤트 연출</label>
            <span>{event.cpuLoad}%</span>
          </div>
          <progress
            id="collapse-cpu-meter"
            className="collapse-event-cpu-meter block h-2 w-full overflow-hidden rounded-full"
            value={event.cpuLoad}
            max={100}
          />
        </div>
      )}
    </section>
  </>
);

export default WorldCollapseEvent;
