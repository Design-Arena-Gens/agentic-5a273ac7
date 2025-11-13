import Link from "next/link";

const featureHighlights = [
  {
    icon: "🎞️",
    title: "Text-to-Film Engine",
    description: "Turn any idea into a cinematic sequence with depth-aware composition, realistic lighting, and camera-aware motion."
  },
  {
    icon: "🧠",
    title: "Narrative Intuition",
    description: "Harness a story-driven diffusion model that keeps characters, continuity, and tone consistent across every edit."
  },
  {
    icon: "⚡",
    title: "Realtime Direction",
    description: "Fine-tune framing, pacing, and voiceover in realtime while Sora AI renders new takes in the background."
  },
  {
    icon: "🌌",
    title: "Physics-Literate Worlds",
    description: "Generate worlds that obey physics, weather, and light, so your scenes stay believable even in surreal settings."
  }
];

const metrics = [
  { value: "4K", label: "Maximum resolution with adaptive upscaling" },
  { value: "32s", label: "Longest continuous shot per prompt" },
  { value: "92%", label: "Storyboard to final cut match rate" },
  { value: "6x", label: "Faster campaign delivery for creative teams" }
];

const timeline = [
  {
    heading: "1. Imagine",
    body: "Feed Sora AI a simple text prompt or storyboard. Our adaptive prompt engine interprets cinematic language, camera cues, and emotion to set up your scene."
  },
  {
    heading: "2. Direct",
    body: "Use the live director console to adjust camera paths, lighting moods, and character emotions. Every tweak updates the next render in seconds."
  },
  {
    heading: "3. Release",
    body: "Export in your preferred format with baked-in LUTs, captions, and version tracking that fit seamlessly into your studio pipeline."
  }
];

export default function Home() {
  return (
    <main>
      <section className="hero glass gradient-border">
        <span className="hero-badge">Introducing Sora AI</span>
        <h1 className="hero-title">Generate cinematic worlds straight from your imagination.</h1>
        <p className="hero-body">
          Sora AI transforms text prompts into immersive films with story awareness, physics literacy, and scene-level continuity.
          From concept art to theatrical releases, direct every frame with precision.
        </p>
        <div className="hero-actions">
          <Link className="cta-button primary" href="#request-access">
            Request early access
          </Link>
          <Link className="cta-button secondary" href="#discover">
            Discover the platform
          </Link>
        </div>
        <div className="video-preview glass" aria-hidden>
          <iframe
            title="Sora AI cinematic showcase"
            src="https://www.youtube.com/embed/2erywMKKjV8?autoplay=0&mute=1&rel=0&modestbranding=1"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>

      <section id="discover" className="section">
        <h2 className="section-title">Everything you need to direct AI-native cinema</h2>
        <p className="section-subtitle">
          Sora AI brings studio-grade tooling to the browser. Iterate on scripts, explore visual treatments, and ship entire campaigns
          without leaving the platform.
        </p>
        <div className="feature-grid">
          {featureHighlights.map((feature) => (
            <article key={feature.title} className="feature-card glass">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Built for studios, brands, and visionary creators</h2>
        <p className="section-subtitle">
          Integrate Sora AI into creative pipelines with enterprise-grade security, accelerated rendering, and collaboration tools
          designed for distributed teams.
        </p>
        <div className="metrics">
          {metrics.map((metric) => (
            <article key={metric.label} className="metric-card glass">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How Sora AI fits into your creative flow</h2>
        <div className="timeline">
          {timeline.map((item) => (
            <article key={item.heading} className="timeline-item glass">
              <strong>{item.heading}</strong>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="request-access" className="section cta">
        <h2>Ready to co-direct with Sora AI?</h2>
        <p>
          Join the waitlist to access the closed beta, collaborate with our research team, and shape the future of AI-driven cinema.
        </p>
        <Link className="cta-button primary" href="mailto:founders@sora.ai">
          Join the beta waitlist
        </Link>
      </section>

      <footer className="footer">© {new Date().getFullYear()} Sora AI. All rights reserved.</footer>
    </main>
  );
}
