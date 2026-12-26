import Link from "next/link";
import { upcomingActivities } from "@/lib/data";

// "Your upcoming activities": a short calendar-style list of what's on at school.
// Every item is a sample event. Real listings will come from the campus.
export default function UpcomingActivities() {
  return (
    <section className="panel upcoming" aria-labelledby="upcoming-title">
      <div className="upcoming-head">
        <h2 id="upcoming-title" className="h3">Your upcoming activities</h2>
        <Link href="/explore?tab=campus" className="btn-link">See all</Link>
      </div>
      <ul className="stack">
        {upcomingActivities.map((a) => (
          <li key={a.id}>
            <Link href="/explore?tab=campus" className="event-row">
              <span className="event-date" aria-hidden>
                <small>{a.month}</small>
                <strong>{a.day}</strong>
              </span>
              <span className="event-text">
                <strong>{a.title}</strong>
                <span className="small">
                  Sample event · {a.place}
                  <span className="sr-only"> on {a.month} {a.day}</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
