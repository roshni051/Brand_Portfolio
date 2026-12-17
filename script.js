const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");

if (burgerBtn && navLinks) {
  burgerBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const yrEl = document.getElementById("yr");
if (yrEl) {
  yrEl.textContent = String(new Date().getFullYear());
}

const caseData = {
  abcl: {
    kicker: "CASE STUDY 01 // ADITYA BIRLA CAPITAL",
    title: "Simplifying Lending & Digital Journeys",
    lead: "Partner enablement, multi-channel incentive campaigns, and funnel tracking across 150+ DSAs during my Sales Trainee tenure (Jul 2025 – Jun 2026).",
    strategy: [
      {
        heading: "Product Positioning & Partner Clarity",
        body: "Structured clear value talking points across Normal and Hybrid Term Loans, Dropline and Hybrid Flexi Overdrafts, and Balance Transfers so channel partners could match products to customer needs quickly."
      },
      {
        heading: "Digital Journey Adoption",
        body: "Promoted rapid-disbursal Tatkal Personal Loans (2–3 hour turnaround) and DigiLocker-enabled digital flows to reduce paperwork friction."
      },
      {
        heading: "Multi-Channel Incentive Campaigns",
        body: "Rolled out zero-fee waivers, additional payout slabs, overachievement boosters, and partner recognition drives via WhatsApp, email, and field touchpoints."
      }
    ],
    metrics: [
      {
        heading: "Scale & Enablement",
        body: "Onboarded 50+ DSA/channel partners and trained 150+ DSAs on Lentra and Salesforce, reducing data-entry errors by 30%."
      },
      {
        heading: "Turnaround & Quality Gains",
        body: "Cut documentation defect rates from 50% to 5% and shifted Field Investigation to a self-service model—reducing TAT from 24 hours to 2 hours and saving ~₹300 per case."
      },
      {
        heading: "Pipeline & Cohort Tracking",
        body: "Built Excel and Power BI dashboards covering ~45 monthly loan applications (~₹30 lakh monthly volume, ~90% approval accuracy) alongside early-bounce and repayment cohort reviews."
      }
    ]
  },
  airtel: {
    kicker: "CASE STUDY 02 // AIRTEL PAYMENTS BANK",
    title: "Hyper-Local Merchant Growth",
    lead: "Field GTM and retail onboarding across 14 Madhya Pradesh zones during my Summer Internship (May 2024 – Jun 2024).",
    strategy: [
      {
        heading: "Campaign Alignment (Chunauti Udaan Ki)",
        body: "Aligned daily field outreach with campaign objectives so retailers and promoters understood both immediate transaction benefits and ongoing incentives."
      },
      {
        heading: "Localized Product Pitching",
        body: "Tailored value propositions for Airtel Payments Bank Prime, FASTag, and banking services to fit each shopkeeper's customer footfall and daily cash flow."
      }
    ],
    metrics: [
      {
        heading: "Outreach & Conversion",
        body: "Completed 600+ outreach calls in 24 days and onboarded 60+ retailers (~20% pitch-to-onboard conversion rate)."
      },
      {
        heading: "14-Zone MIS Reporting",
        body: "Tracked retailer onboarding, promoter activity, and zone-level performance in Excel and Power BI for weekly reviews."
      }
    ]
  },
  d2c: {
    kicker: "CASE STUDY 03 // BRAND LAUNCH CAPSTONE",
    title: "Good Things. Less Waste.",
    lead: "A conceptual full-funnel D2C launch plan for refillable home and personal care designed for Tier-1 urban consumers.",
    strategy: [
      {
        heading: "Consumer Insight & Positioning",
        body: "Targets urban 'Conscious Pragmatists' (ages 24–34) with a practical message—'Keep the bottle. Refill for less'—focusing on aesthetics and everyday savings rather than guilt."
      },
      {
        heading: "Meta & Instagram Creative Funnel",
        body: "Pairs a 15-second clutter-swap Reel at top of funnel with a ₹499 Starter Kit comparison carousel and micro-creator demos in Bengaluru and Mumbai."
      },
      {
        heading: "Day-30 Retention Loop",
        body: "Uses automated WhatsApp and email refill nudges around Day 30 with a 15% bundle offer to drive repeat orders."
      }
    ],
    metrics: [
      {
        heading: "Pricing & Savings Angle",
        body: "₹499 Starter Kit (3 dispensers + 6 concentrate tablets) with refill tablets priced around ~30% less than buying a new single-use bottle each month."
      },
      {
        heading: "Illustrative Funnel Targets",
        body: "Benchmarked around >30% 3-second thumbstop ratio, 1.5–2.2% Meta CTR, ₹300–₹350 CAC on a ₹599 AOV, 35%+ Day-45 reorder rate, and a 3:1 6-month LTV:CAC target."
      }
    ]
  }
};

const modal = document.getElementById("caseModal");
const drawerKicker = document.getElementById("drawerKicker");
const drawerTitle = document.getElementById("drawerTitle");
const drawerLead = document.getElementById("drawerLead");
const drawerBody = document.getElementById("drawerBody");
const tabStrategy = document.getElementById("tabStrategy");
const tabMetrics = document.getElementById("tabMetrics");

let activeKey = "abcl";
let activeMode = "strategy";

function renderDrawer() {
  const item = caseData[activeKey];
  if (!item || !drawerBody) return;

  drawerKicker.textContent = item.kicker;
  drawerTitle.textContent = item.title;
  drawerLead.textContent = item.lead;

  const blocks = activeMode === "strategy" ? item.strategy : item.metrics;
  drawerBody.innerHTML = blocks
    .map(
      (b) => `<div class="drawer-block"><h3>${b.heading}</h3><p>${b.body}</p></div>`
    )
    .join("");

  tabStrategy.classList.toggle("active", activeMode === "strategy");
  tabMetrics.classList.toggle("active", activeMode === "metrics");
}

function openCase(key) {
  activeKey = key;
  activeMode = "strategy";
  renderDrawer();
  if (modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeCase() {
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

document.querySelectorAll(".open-case-btn").forEach((btn) => {
  btn.addEventListener("click", () => openCase(btn.dataset.case));
});

if (tabStrategy) {
  tabStrategy.addEventListener("click", () => {
    activeMode = "strategy";
    renderDrawer();
  });
}

if (tabMetrics) {
  tabMetrics.addEventListener("click", () => {
    activeMode = "metrics";
    renderDrawer();
  });
}

document.querySelectorAll("[data-close-drawer]").forEach((el) => {
  el.addEventListener("click", closeCase);
});

if (document.getElementById("drawerClose")) {
  document.getElementById("drawerClose").addEventListener("click", closeCase);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && modal.classList.contains("open")) {
    closeCase();
  }
});
