import { scheduleEvents } from "@/data/ScheduleEvents";
import { weekDays } from "@/data/WeekDays";
import { Icon } from "@/components/ui/Icon";

export type ScheduleCardProps = Record<never, never>;

export function ScheduleCard({}: ScheduleCardProps) {
  return (
    <section className="panel schedule-panel" id="schedule">
      <div className="section-heading compact-heading">
        <div>
          <p className="eyebrow">YOUR PLAN</p>
          <h2>This week</h2>
        </div>
        <button className="text-button">
          Full calendar <Icon name="arrow" size={15} />
        </button>
      </div>
      <div className="week-strip" aria-label="Week of November 30">
        {weekDays.map(([day, date], index) => (
          <div
            className={`week-day${index === 4 ? " week-day-active" : ""}${index === 4 ? " week-day-has-event" : ""}`}
            key={`${day}${date}`}
          >
            <span>{day}</span>
            <strong>{date}</strong>
          </div>
        ))}
      </div>
      {scheduleEvents.map((event) => (
        <div
          className={`schedule-event${event.secondary ? " schedule-event-secondary" : ""}`}
          key={event.title}
        >
          <span className="event-time">{event.time}</span>
          <span className="event-rule" />
          <div className="event-details">
            <strong>{event.title}</strong>
            <span>
              {event.live && <span className="event-live-dot" />}
              {event.description}
            </span>
          </div>
          <span className="event-duration">{event.duration}</span>
        </div>
      ))}
      <a href="#course" className="schedule-link">
        See all upcoming sessions <Icon name="arrow" size={15} />
      </a>
    </section>
  );
}
