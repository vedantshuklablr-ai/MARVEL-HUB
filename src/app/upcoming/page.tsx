import { ArrowUpRight, CalendarDays } from "lucide-react";
import Link from "next/link";

export default function UpcomingPage() {
  return (
    <section className="page-shell standard-page">
      <div className="page-heading">
        <span className="section-index">RELEASE CALENDAR / 001</span>
        <h1>On the horizon.</h1>
        <p>Only titles with a publicly verified release date will appear here.</p>
      </div>
      <div className="empty-state">
        <CalendarDays size={25} />
        <h3>No upcoming dates confirmed in this archive.</h3>
        <p>Upcoming titles are intentionally omitted until their release information can be verified.</p>
        <Link className="button button-outline" href="/catalogue">Explore released titles <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
}
