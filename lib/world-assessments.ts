export const assessmentGuidance: Record<string, { sample: string; mistake: string }> = {
  'Economics for Everyone': {
    sample: 'April 2025 US CPI rose 2.3% from April 2024. That was a slower annual increase than in March. A household with a larger rent or fuel share can face a different change from the index.',
    mistake: 'Treating a slower rise in the index as a fall in prices, or treating a national basket as a personal spending record.',
  },
  'Money for Everyone': {
    sample: 'For a ₹10,000 purchase, six payments of ₹1,800 cost ₹10,800. Four payments of ₹2,650 plus a ₹300 upfront fee cost ₹10,900. Compare payment dates and affordability as well as total cost.',
    mistake: 'Comparing instalments while overlooking the number of payments or upfront fees.',
  },
  'Business for Everyone': {
    sample: 'Meals sell for ₹100 and cost ₹60 each to make. With ₹4,000 in monthly fixed costs, 100 meals break even. If every customer pays next month, the stall still needs ₹10,000 to cover this month’s costs.',
    mistake: 'Counting sales on credit as cash already available for wages and suppliers.',
  },
  'Technology for Everyone': {
    sample: 'Record the time and error rate for 50 manually checked invoices. Try automation on a comparably difficult batch and include time spent on review. Stop if serious errors rise, even if processing is faster.',
    mistake: 'Comparing the automated step with the whole manual process and leaving out the new review work.',
  },
  'Understanding the News': {
    sample: 'The BEA June 2025 release estimated that US real GDP fell in Q1 2025 at a 0.5% annual rate. A precise headline names the quarter and annualized rate, and identifies the release as an estimate.',
    mistake: 'Reading an annualized quarter-on-quarter rate as the change from the same quarter a year earlier.',
  },
  'Thinking Like a Business Leader': {
    sample: 'Keep enough cash to cover a weak month first. Compare interest saved by repaying debt with the machine’s return under conservative sales assumptions. If committed orders cover the new capacity, the machine may move ahead of debt repayment.',
    mistake: 'Ranking options on the best-case return alone and overlooking liquidity and reversibility.',
  },
};
