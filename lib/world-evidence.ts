export const evidence = {
  'ECO-001': {
    title: 'US consumer price inflation',
    measure: '12-month change in the all-items CPI-U, before seasonal adjustment',
    periods: [['February 2025', 2.8], ['March 2025', 2.4], ['April 2025', 2.3]],
    released: '2025-05-13',
    releaseLabel: '13 May 2025',
    source: 'US Bureau of Labor Statistics',
    url: 'https://www.bls.gov/news.release/archives/cpi_05132025.htm',
    question: 'Inflation fell from 2.8% to 2.3%. How can those figures be consistent with a higher grocery bill?',
  },
  'ECO-003': {
    title: 'US real GDP growth',
    measure: 'Change from the previous quarter, seasonally adjusted and expressed at an annual rate',
    periods: [['Q3 2024', 3.1], ['Q4 2024', 2.4], ['Q1 2025', -0.5]],
    released: '2025-06-26',
    releaseLabel: '26 June 2025',
    source: 'US Bureau of Economic Analysis',
    url: 'https://www.bea.gov/news/2025/gross-domestic-product-1st-quarter-2025-third-estimate-gdp-industry-and-corporate-profits',
    question: 'Growth slowed from Q3 to Q4 2024. In which quarter in the table did output actually shrink?',
  },
  'ECO-007': {
    title: 'US unemployment rate',
    measure: 'Share of the civilian labour force that was unemployed, seasonally adjusted',
    periods: [['February 2025', 4.1], ['March 2025', 4.2], ['April 2025', 4.2]],
    released: '2025-05-02',
    releaseLabel: '2 May 2025',
    source: 'US Bureau of Labor Statistics',
    url: 'https://www.bls.gov/news.release/archives/empsit_05022025.htm',
    question: 'The unemployment rate held at 4.2% in April. What other figure would you check to see whether fewer people were looking for work?',
  },
} satisfies Record<string, {
  title: string;
  measure: string;
  periods: [string, number][];
  released: string;
  releaseLabel: string;
  source: string;
  url: string;
  question: string;
}>;

export const indiaInflation = {
  title: 'India consumer price inflation',
  measure: '12-month change in All India CPI (General), rural and urban combined, 2012 base',
  periods: [['February 2025', 3.61], ['March 2025', 3.34], ['April 2025', 3.16]],
  released: '2025-05-13',
  releaseLabel: '13 May 2025',
  source: 'MoSPI / National Statistics Office',
  url: 'https://www.mospi.gov.in/sites/default/files/press_release/CPI_PR_13May25.pdf',
  question: 'The April figure was provisional in this release. What household spending weights could make your experience differ from the national CPI?',
} satisfies (typeof evidence)['ECO-001'];