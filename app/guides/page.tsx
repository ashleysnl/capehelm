import { ArrowIcon, PageShell, SiteLink } from "../../components/SiteShell";
import { createPageMetadata } from "../../config/pageMetadata";

export const metadata = createPageMetadata({
  title: "Personal Finance Guides | Capehelm",
  description:
    "Practical Capehelm guides to household spending, inflation, subscriptions, sinking funds, net worth, transaction analysis, budgeting, cash-flow forecasting and local-first personal finance.",
  path: "/guides",
});

export const dynamic = "force-static";

export default function GuidesPage() {
  return (
    <PageShell>
      <header className="guides-hero section-shell">
        <p className="eyebrow"><span /> Capehelm Guides</p>
        <h1>Clear thinking for <em>everyday finances.</em></h1>
        <p>Practical explanations for understanding what happened, making a plan and seeing what may come next.</p>
      </header>

      <section className="guides-index section-shell" aria-labelledby="latest-guide-title">
        <div className="guides-index-heading">
          <p className="eyebrow"><span /> Latest guide</p>
          <p>Useful on its own. Connected to Capehelm where the product can help.</p>
        </div>
        <div className="guides-list">
          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Annual bills · Savings planning</span>
              <time dateTime="2026-12-31">December 31, 2026</time>
            </div>
            <div>
              <h2 id="latest-guide-title">Sinking Funds in Canada: Budget for Annual Bills Before They’re Due</h2>
              <p>Give irregular expenses a regular place in your budget, with a worked example that accounts for the actual due dates of insurance, registration and property tax.</p>
              <SiteLink className="text-link" href="/guides/sinking-funds-annual-bills-canada">Plan annual bills with sinking funds <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>Bill date</span><i>→</i><span>Save gradually</span><i>→</i><span>Ready to pay</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Household planning · Privacy</span>
              <time dateTime="2026-11-02">November 2, 2026</time>
            </div>
            <div>
              <h2>How to Share a Household Money Picture Without Sharing Bank Passwords</h2>
              <p>Build a focused view of shared bills, spending and near-term cash flow while each person keeps control of their own banking access.</p>
              <SiteLink className="text-link" href="/guides/share-household-finances-without-bank-passwords">Share a household money picture <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>Separate access</span><i>→</i><span>Shared picture</span><i>→</i><span>Next action</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Holiday spending · Cash flow</span>
              <time dateTime="2026-10-19">October 19, 2026</time>
            </div>
            <div>
              <h2>Holiday Budgeting in Canada: Plan Purchases and Payment Dates</h2>
              <p>Connect your seasonal spending limit to paydays and card payments, with a worked example that exposes a cash squeeze before payday.</p>
              <SiteLink className="text-link" href="/guides/holiday-budget-cash-flow-plan-canada">Plan holiday spending and payment dates <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>Purchase</span><i>→</i><span>Payment date</span><i>→</i><span>Cash left</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Household spending · Inflation</span>
              <time dateTime="2026-10-05">October 5, 2026</time>
            </div>
            <div>
              <h2>How to Compare Your Household Spending Year Over Year in Canada</h2>
              <p>Compare the same months, review categories carefully and use Canadian inflation data as context for your own transaction history.</p>
              <SiteLink className="text-link" href="/guides/compare-household-spending-year-over-year-canada">Compare spending year over year <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>Last year</span><i>→</i><span>This year</span><i>→</i><span>Review</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Subscriptions · Recurring spending</span>
              <time dateTime="2026-10-01">October 1, 2026</time>
            </div>
            <div>
              <h2>How to Find Subscriptions and Recurring Charges on Your Bank Statement</h2>
              <p>Find forgotten subscriptions and repeating charges, convert small monthly payments into annual cost, and build a recurring-spending audit from your own transaction history.</p>
              <SiteLink className="text-link" href="/guides/how-to-find-subscriptions-recurring-charges-bank-statement">Find recurring charges and subscriptions <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>$20 / month</span><i>→</i><span>$240 / year</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Net worth · Long-term progress</span>
              <time dateTime="2026-10-01">October 1, 2026</time>
            </div>
            <div>
              <h2>How to Track Your Net Worth Without Connecting Your Bank Accounts</h2>
              <p>Track assets and liabilities over time, understand what actually drives changes in your net worth, and build a long-term financial picture without connecting your accounts.</p>
              <SiteLink className="text-link" href="/guides/how-to-track-net-worth-without-bank-connections">Track net worth without bank connections <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>$878k assets</span><i>−</i><span>$438k owed</span><i>=</i><span>$440k net worth</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>CSV · Transaction analysis</span>
              <time dateTime="2026-09-30">September 30, 2026</time>
            </div>
            <div>
              <h2>How to Analyze Your Bank Transactions From a CSV File</h2>
              <p>Turn a bank or credit-card CSV into something useful by cleaning transactions, organizing merchants and categories, and finding the spending patterns hidden in the data.</p>
              <SiteLink className="text-link" href="/guides/how-to-analyze-bank-transactions-csv">Analyze bank statement CSVs <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>Export</span><i>→</i><span>Clean</span><i>→</i><span>Analyze</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Forecasting · How-to</span>
              <time dateTime="2026-09-29">September 29, 2026</time>
            </div>
            <div>
              <h2>How to Forecast Your Personal Cash Flow for the Next 14 Days</h2>
              <p>Build a simple two-week cash-flow forecast and learn why the lowest point in your projected balance can matter more than where you end.</p>
              <SiteLink className="text-link" href="/guides/how-to-forecast-personal-cash-flow-14-days">Build a 14-day cash-flow forecast <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>$4,800</span><i>→</i><span>$2,560 low</span><i>→</i><span>$6,460</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Privacy · Local-first</span>
              <time dateTime="2026-09-28">September 28, 2026</time>
            </div>
            <div>
              <h2>Do Personal Finance Apps Need Access to Your Bank Account?</h2>
              <p>Automatic bank connections are convenient, but they aren&apos;t the only way to manage money. Here&apos;s the trade-off between connected and local-first personal finance.</p>
              <SiteLink className="text-link" href="/guides/do-personal-finance-apps-need-bank-access">Understand personal finance app bank access <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual guide-index-visual-paths" aria-hidden="true">
              <span>Bank</span><i>→</i><span>CSV</span><i>→</i><span>Finance Document</span>
            </div>
          </article>

          <article className="guide-index-card">
            <div className="guide-index-meta">
              <span>Budgeting · Forecasting</span>
              <time dateTime="2026-09-28">September 28, 2026</time>
            </div>
            <div>
              <h2>Budget vs. Cash-Flow Forecast: What&apos;s the Difference?</h2>
              <p>A budget tells you what you planned. A cash-flow forecast tells you what&apos;s about to happen. You need both.</p>
              <SiteLink className="text-link" href="/guides/budget-vs-cash-flow-forecast">Compare budgeting and cash-flow forecasting <ArrowIcon /></SiteLink>
            </div>
            <div className="guide-index-visual" aria-hidden="true">
              <span>Budget</span><i>→</i><span>Actuals</span><i>→</i><span>Forecast</span>
            </div>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
