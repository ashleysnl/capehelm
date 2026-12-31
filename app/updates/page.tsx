import { AppStoreLink, ArrowIcon, PageShell, SiteLink } from "../../components/SiteShell";
import { createPageMetadata } from "../../config/pageMetadata";
import { iPhoneAppStoreDestination, isIPhoneAppStoreLive, releaseConfig } from "../../config/site";

export const metadata = createPageMetadata({
  title: "What's New in Capehelm | Product Updates",
  description: "Follow Capehelm's Mac experience refinements and first iPhone companion release, including visual progress, clearer trends, and focused navigation.",
  path: "/updates",
});

export const dynamic = "force-static";

const improvements = [
  { number: "01", title: "See your plan take shape.", body: "Budget fills, net-worth movements, and dashboard progress indicators reveal their values as you enter a view. Targets and totals stay fixed and readable." },
  { number: "02", title: "Read the story behind the numbers.", body: "Smoother three-month Category trends connect the actual data points. Refined charts make it easier to scan your spending and financial progress at a glance." },
  { number: "03", title: "Return to the work that matters.", body: "Navigation, chart presentation and visual consistency have been refined across the finance workspace, with an emphasis on responsive interactions." },
];

export default function UpdatesPage() {
  return (
    <PageShell>
      <header className="page-hero section-shell">
        <p className="eyebrow"><span /> Capehelm product updates</p>
        <h1>A clearer financial picture.<br /><em>Now with more focus.</em></h1>
        <p>One thoughtful Mac refinement and a first step toward taking your financial picture with you. Product availability is listed separately for each platform.</p>
        <div className="page-subnav" aria-label="Release sections">
          <a href="#mac-update">Mac refresh</a>
          <a href="#iphone">iPhone companion</a>
          <SiteLink href="/download">Downloads</SiteLink>
        </div>
      </header>

      <section className="section-shell release-details" id="mac-update" aria-labelledby="mac-update-title">
        <div className="section-intro">
          <p className="eyebrow"><span /> {releaseConfig.macRefreshAvailable ? "Available on Mac · 1.1.1" : "Upcoming Mac update"}</p>
          <h2 id="mac-update-title">Clarity in motion.</h2>
          <p>{releaseConfig.macRefreshAvailable ? "The Mac update brings a more cohesive experience to the full financial workspace." : "The next Mac update is designed to bring a more cohesive experience to the full financial workspace."}</p>
        </div>
        <div className="release-card-grid">
          {improvements.map((item) => (
            <article className="release-card" key={item.number}>
              <span className="release-index">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="compact-cta section-shell release-companion" id="iphone" aria-labelledby="iphone-release-title">
        <div>
          <p className="eyebrow"><span /> {isIPhoneAppStoreLive ? "First public iPhone release · 1.1.0" : "Coming to iPhone"}</p>
          <h2 id="iphone-release-title">Your financial picture, close at hand.</h2>
          <p>A focused iPhone companion for reviewing your plan and following your wealth picture. The Mac remains your complete financial workspace. One Capehelm subscription covers both platforms once both apps are available.</p>
          <p>{isIPhoneAppStoreLive ? "Capehelm for iPhone is available on the App Store." : "The iPhone companion is being prepared for its first public release. A download link will be added once the App Store listing is available."}</p>
        </div>
        <div>
          {isIPhoneAppStoreLive ? <SiteLink className="button" href={iPhoneAppStoreDestination} target="_blank" rel="external noopener noreferrer">Download for iPhone <ArrowIcon /></SiteLink> : <SiteLink className="button button-secondary" href="/features">Explore the Mac workspace <ArrowIcon /></SiteLink>}
          <SiteLink className="text-link" href="/support">Get support <ArrowIcon /></SiteLink>
        </div>
      </section>

      <section className="download-footer-cta section-shell">
        <p>Keep the complete picture on your Mac. Explore Capehelm’s privacy-first approach and download the current Mac version.</p>
        <div>
          <AppStoreLink className="button">Download on the Mac App Store <ArrowIcon /></AppStoreLink>
          <SiteLink className="text-link" href="/privacy">Privacy Policy</SiteLink>
        </div>
      </section>
    </PageShell>
  );
}
