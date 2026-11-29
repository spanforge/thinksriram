export const caseStudies = [
  [
    "Microsoft",
    "Recurring revenue",
    "Its FY2024 report described a shift from on-premises Office licences toward Microsoft 365 subscriptions.",
    "A subscription ties future revenue to renewals. Installed customers create an opportunity to earn ongoing revenue by improving a service they already use.",
    "What would help you separate growth from adding seats from growth due to higher prices or premium plans?",
    "https://www.microsoft.com/investor/reports/ar24/index.html",
    "https://www.microsoft.com/en-us/Investor/"
  ],
  [
    "Costco",
    "Membership",
    "Costco announced a fee increase effective September 2024 for its US and Canadian membership tiers.",
    "A membership can change how a retailer prices its merchandise. Shoppers judge the annual fee against the savings and convenience they actually use.",
    "After a fee increase, what would renewal rates tell you that merchandise revenue alone cannot?",
    "https://investor.costco.com/news/news-details/2024/Costco-Wholesale-Corporation-Reports-June-Sales-Results-and-Announces-Quarterly-Cash-Dividend-and-Plans-for-Membership-Fee-Increase/default.aspx",
    "https://investor.costco.com/"
  ],
  [
    "Amazon",
    "Scale",
    "Amazon’s 2022 shareholder letter described reorganising its US fulfilment network into eight interconnected regions.",
    "Bigger networks create more ways to place inventory, but also more ways to send it along an expensive route. The design of the network determines how much scale helps.",
    "Which metrics would show that regionalisation lowered costs without reducing product availability?",
    "https://ir.aboutamazon.com/files/doc_downloads/AnnualMeetingMaterials/2023/2022-Shareholder-Letter.pdf",
    "https://ir.aboutamazon.com/"
  ],
  [
    "NVIDIA",
    "Competitive advantage",
    "NVIDIA’s FY2024 investor presentation described CUDA as part of the company’s accelerated-computing ecosystem.",
    "Software tools, libraries and developer familiarity can matter alongside chip performance. Changing platforms can involve porting code, retesting and retraining a team.",
    "What would convince you that an alternative chip was cheaper for the whole workflow?",
    "https://investor.nvidia.com/files/doc_financials/2024/q3/nvda-f3q24-investor-presentation-final.pdf",
    "https://investor.nvidia.com/financial-info/annual-reports-and-proxies/default.aspx"
  ],
  [
    "Berkshire Hathaway",
    "Capital allocation",
    "In its 2025 shareholder letter, Berkshire described holding and investing insurance float while reserving it for future claims.",
    "Cash from premiums can be invested ahead of claims. The ability to use it depends on adequate underwriting and having cash and liquid assets available when losses arrive.",
    "What evidence would distinguish inexpensive float from float made costly by underwriting losses?",
    "https://www.berkshirehathaway.com/letters/2025ltr.pdf",
    "https://www.berkshirehathaway.com/reports.html"
  ],
  [
    "Toyota",
    "Production efficiency",
    "Toyota’s FY2022 filing identifies just-in-time production and jidoka as the two pillars of its production system.",
    "Running smaller inventories exposes coordination problems sooner. Stopping when a defect appears can save downstream rework even though it costs production time now.",
    "Which disruption would justify holding a buffer for a component that is normally delivered just in time?",
    "https://global.toyota/pages/global_toyota/ir/library/sec/20-F_202203_final.pdf",
    "https://global.toyota/en/ir/"
  ],
  [
    "TCS",
    "Services economics",
    "The FY2025 integrated report lists application development and maintenance, consulting, and business operations among TCS’s services.",
    "A services firm sells the ability to deliver an outcome for a client. Profit depends on the mix of work, the staff time it takes and the risks assumed in the contract.",
    "How might a fixed-price contract change the effects of an unexpected delay compared with hourly billing?",
    "https://www.tcs.com/content/dam/tcs/investor-relations/financial-statements/2024-25/ar/annual-report-2024-2025.pdf",
    "https://www.tcs.com/investor-relations"
  ],
  [
    "Visa",
    "Network effects",
    "Visa’s FY2025 annual report publishes transaction volumes and payment credentials as separate measures of its network.",
    "A payment credential is more useful when more merchants accept it. More cardholders can in turn make accepting the network worthwhile for a merchant.",
    "Where would you look for evidence that a growing network offers more value to users than it used to?",
    "https://annualreport.visa.com/financials/default.aspx",
    "https://investor.visa.com/"
  ],
  [
    "Netflix",
    "Subscriptions",
    "Netflix’s 2024 annual report describes streaming subscriptions as a primary source of revenue.",
    "Programming has to do more than win a first sign-up. It also has to make the service worth keeping after the viewer finishes the show that brought them there.",
    "What would you measure to judge a programme whose audience is small but unusually likely to renew?",
    "https://ir.netflix.net/financials/annual-reports-and-proxies/",
    "https://ir.netflix.net/financials/quarterly-earnings/"
  ],
  [
    "Kodak",
    "Disruption",
    "Kodak dates its digital camera prototype to 1975 and its consumer DC40 launch to 1995.",
    "An invention can prove that a technology works. Making a viable new business also requires deciding how to earn money as the activity shifts away from film and processing.",
    "What could a customer keep paying Kodak for after taking a photo no longer required a roll of film?",
    "https://www.kodak.com/en/company/page/milestones/",
    "https://investor.kodak.com/"
  ]
].map(([company, concept, history, interpretation, question, source, current]) => ({ company, concept, history, interpretation, question, source, current }));
