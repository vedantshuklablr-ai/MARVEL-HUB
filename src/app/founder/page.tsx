import { ArrowUpRight, Compass } from "lucide-react";

export default function FounderPage() {
  return (
    <section className="page-shell standard-page story-page">
      <div className="story-art">
        <div className="story-orbit" /><span className="story-monogram">MH</span>
        <span className="story-art-caption">MARVEL HUB / A FAN PROJECT</span>
      </div>
      <div className="story-copy">
        <span className="section-index">OUR STORY / 001</span>
        <h1>Made for the<br /><em>curious fan.</em></h1>
        <p className="story-lead">Marvel Hub is an independent fan project built to make the sprawling world of Marvel on screen easier to explore.</p>
        <div className="placeholder-card">
          <Compass size={17} />
          <div><strong>Founder story coming soon</strong><p>The founder’s name, biography, and photo will be added when supplied. No personal details have been invented.</p></div>
        </div>
        <a className="text-link" href="/contact">Share your story with us <ArrowUpRight size={14} /></a>
      </div>
    </section>
  );
}
