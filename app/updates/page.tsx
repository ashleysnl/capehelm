import { AppStoreLink, ArrowIcon, PageShell, SiteLink } from "../../components/SiteShell";
import { createPageMetadata } from "../../config/pageMetadata";
import { iPhoneAppStoreDestination, isIPhoneAppStoreLive, releaseConfig, siteAssetPath } from "../../config/site";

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

const macScreens = [
  { file: "mac-dashboard", title: "Dashboard", alt: "Capehelm for Mac Dashboard with a fictional December financial overview, spending pace, financial progress and Capehelm Guide." },
  { file: "mac-budget", title: "Budget Health", alt: "Capehelm Mac Budget Health showing fictional spending progress bars, budget groups and monthly totals." },
  { file: "mac-net-worth", title: "Net Worth", alt: "Capehelm Mac Net Worth with fictional asset and liability totals, net-worth history and account movements." },
];

const phoneScreens = [
  { file: "iphone-forecast", title: "Forecast", alt: "Capehelm for iPhone Forecast with fictional safe-to-spend, checking and credit balances, and 14-day outlook." },
  { file: "iphone-plan", title: "Plan", alt: "Capehelm for iPhone Plan with a fictional December monthly remainder, income, expenditures and budget progress." },
  { file: "iphone-wealth", title: "Wealth", alt: "Capehelm for iPhone Wealth with fictional net worth, assets, liabilities and net-worth history." },
  { file: "iphone-retirement", title: "Retirement", alt: "Capehelm for iPhone Retirement with fictional conservative, expected and optimistic projections." },
];

function ReleaseGallery({ screens, phone = false }: { screens: typeof macScreens; phone?: boolean }) {
  return (
    <div className={phone ? "release-gallery release-gallery-phone" : "release-gallery release-gallery-mac"}>
      {screens.map((screen) => (
        <figure key={screen.file} className="release-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteAssetPath(`/product/release/${screen.file}.webp`)} alt={screen.alt} width={phone ? 690 : 1440} height={phone ? 1500 : 932} loading="lazy" decoding="async" />
          <figcaption>{screen.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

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
        <div className="release-gallery-intro">
          <p className="eyebrow"><span /> The Mac workspace</p>
          <p>Actual release-candidate screenshots with fictional demo data.</p>
        </div>
        <ReleaseGallery screens={macScreens} />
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

      <section className="section-shell release-phone-preview" aria-labelledby="iphone-preview-title">
        <div className="section-intro">
          <p className="eyebrow"><span /> A closer look at iPhone</p>
          <h2 id="iphone-preview-title">A few important things, within reach.</h2>
          <p>Actual companion screenshots with fictional demo data. Forecast, Plan and Wealth help keep the picture in view.</p>
        </div>
        <ReleaseGallery screens={phoneScreens} phone />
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
