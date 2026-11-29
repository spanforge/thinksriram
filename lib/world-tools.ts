type Input = { label: string; defaultValue: number; min: number; max: number; step: number };
type Outcome = { label: string; value: number | null; unit: string };
type Tool = { name: string; inputs: Input[]; formula: string; assumptions: string; question: string; calculate: (values: number[]) => Outcome[] };

const input = (label: string, defaultValue: number, min = 0, max = 1e9, step = 1): Input => ({ label, defaultValue, min, max, step });
const rate = (label: string, value: number, min = 0, max = 100) => input(label, value, min, max, 0.01);
const years = (value: number) => input('Years', value, 0, 50);
const rupees = (label: string, value: number) => ({ label, value, unit: 'INR' });
const quantity = (label: string, value: number | null, unit = '') => ({ label, value, unit });
export const tools: Record<string, Tool> = {
  'SIM-001': {
    name: 'Inflation impact', inputs: [input('Starting amount (₹)', 100000), rate('Annual inflation (%)', 6, -50), years(10)],
    formula: 'Today’s purchasing power = starting amount ÷ (1 + annual inflation) ^ years.',
    assumptions: 'Inflation stays constant. The balance earns no interest and receives no contributions.',
    question: 'How much sooner does the same balance lose one quarter of its purchasing power when inflation doubles?',
    calculate: ([p, r, n]) => [rupees('Purchasing power today', p / (1 + r / 100) ** n), rupees('Change in purchasing power', p / (1 + r / 100) ** n - p)],
  },
  'SIM-002': {
    name: 'Compound growth', inputs: [input('Starting amount (₹)', 10000), rate('Annual growth (%)', 5, -50), years(10)],
    formula: 'Ending balance = starting amount × (1 + annual growth) ^ years.',
    assumptions: 'Annual compounding. Constant return, with zero fees, taxes and contributions.',
    question: 'At 5%, does the amount earned in the second decade exceed the first decade’s gain?',
    calculate: ([p, r, n]) => [rupees('Ending balance', p * (1 + r / 100) ** n), rupees('Total gain or loss', p * ((1 + r / 100) ** n - 1))],
  },
  'SIM-003': {
    name: 'Loan repayment', inputs: [input('Loan amount (₹)', 250000), rate('Annual nominal interest (%)', 9), input('Term (months)', 36, 1, 600)],
    formula: 'Monthly payment = principal × monthly rate ÷ (1 − (1 + monthly rate) ^ −months). At zero interest, divide principal by months.',
    assumptions: 'Fixed rate, monthly compounding, one payment at each month end, no fees or early repayment. Totals use unrounded payments.',
    question: 'What happens to the monthly payment and total interest when you extend the term?',
    calculate: ([p, annual, n]) => {
      const r = annual / 1200;
      const payment = r ? p * r / -Math.expm1(-n * Math.log1p(r)) : p / n;
      return [rupees('Monthly payment', payment), rupees('Total interest', Math.max(0, payment * n - p)), rupees('Total repaid', payment * n)];
    },
  },
  'SIM-004': {
    name: 'Salary versus inflation', inputs: [input('Current annual salary (₹)', 600000), rate('Annual raise (%)', 5, -50), rate('Annual inflation (%)', 6, -50), years(5)],
    formula: 'Real salary = current salary × ((1 + raise rate) ÷ (1 + inflation rate)) ^ years.',
    assumptions: 'Salary and prices change annually at constant rates. Tax is excluded.',
    question: 'How much of a nominal raise is needed to keep buying the same basket?',
    calculate: ([p, raise, inflation, n]) => [rupees('Future nominal salary', p * (1 + raise / 100) ** n), rupees('Salary in today’s rupees', p * ((1 + raise / 100) / (1 + inflation / 100)) ** n)],
  },
  'SIM-005': {
    name: 'Business break-even', inputs: [input('Fixed costs (₹)', 4000), input('Price per unit (₹)', 100, 0, 1e6, 0.01), input('Variable cost per unit (₹)', 60, 0, 1e6, 0.01)],
    formula: 'Break-even units = fixed costs ÷ (selling price − variable cost), rounded up to a whole unit.',
    assumptions: 'One product with constant unit economics and fixed costs. The whole-unit threshold is the first volume without a loss.',
    question: 'How many more units do you need to sell if the selling price drops by ₹10?',
    calculate: ([fixed, price, cost]) => {
      const contribution = Math.round(price * 100) - Math.round(cost * 100);
      return [quantity('Units to avoid a loss', fixed === 0 ? 0 : contribution > 0 ? Math.ceil(fixed * 100 / contribution) : null, 'units'), rupees('Contribution per unit', contribution / 100)];
    },
  },
  'SIM-006': {
    name: 'Currency depreciation', inputs: [input('Invoice (foreign currency)', 1000), input('Original rate (₹ per foreign unit)', 80, 0.01, 1e6, 0.01), input('New rate (₹ per foreign unit)', 84, 0.01, 1e6, 0.01)],
    formula: 'Invoice cost = foreign amount × ₹ per foreign unit.',
    assumptions: 'The foreign invoice amount stays fixed. No fees or hedging.',
    question: 'What happens to the cost of the invoice if the rupee strengthens instead?',
    calculate: ([p, before, after]) => [rupees('New invoice cost', p * after), rupees('Change in cost', p * (after - before)), quantity('Change in rupee cost of one foreign unit', 100 * (after / before - 1), '%')],
  },
  'SIM-007': {
    name: 'Supply and demand', inputs: [input('Demand intercept (units)', 100, 1, 10000), input('Demand decrease per ₹', 2, 0.1, 100, 0.1), input('Supply increase per ₹', 3, 0.1, 100, 0.1)],
    formula: 'Demand = intercept − demand slope × price. Supply = supply slope × price. Equilibrium price = intercept ÷ (demand slope + supply slope).',
    assumptions: 'Linear demand and supply. Supply begins at zero, with no price controls or capacity limits.',
    question: 'What happens to price and quantity as producers can supply more at each price?',
    calculate: ([a, b, c]) => [rupees('Equilibrium price', a / (b + c)), quantity('Equilibrium quantity', c * a / (b + c), 'units')],
  },
  'SIM-008': {
    name: 'Opportunity cost', inputs: [input('Hours available', 8, 0, 168), input('Chosen activity value per hour (₹)', 450), input('Best forgone value per hour (₹)', 550)],
    formula: 'Opportunity cost = hours × hourly value of the best forgone option.',
    assumptions: 'The activities are mutually exclusive, immediately available and comparable in money terms.',
    question: 'How would unpaid learning or rest change which use of time you choose?',
    calculate: ([h, chosen, foregone]) => [rupees('Opportunity cost', h * foregone), rupees('Chosen value less forgone value', h * (chosen - foregone))],
  },
  'SIM-009': {
    name: 'Profit margin', inputs: [input('Revenue (₹)', 10000), input('Total expenses (₹)', 7500)],
    formula: 'Profit = revenue − expenses. Margin = profit ÷ revenue × 100.',
    assumptions: 'All revenue and expenses refer to the same period.',
    question: 'Could a business have higher profit and lower margin at the same time?',
    calculate: ([revenue, expense]) => [rupees('Profit or loss', revenue - expense), quantity('Profit margin', revenue === 0 ? null : 100 * (revenue - expense) / revenue, '%')],
  },
  'SIM-010': {
    name: 'Tariff impact', inputs: [input('Taxable import value per unit (₹)', 1000), rate('Tariff rate (%)', 10, 0, 500), rate('Share passed to buyer (%)', 75)],
    formula: 'Duty = taxable import value × tariff rate. Buyer price increase = duty × pass-through share.',
    assumptions: 'Import value and volume stay fixed. Other levies and supplier responses are excluded.',
    question: 'How much of the tariff does the importer absorb at 25% pass-through?',
    calculate: ([p, tariff, pass]) => [rupees('Duty per unit', p * tariff / 100), rupees('Buyer price increase', p * tariff * pass / 10000), rupees('Duty absorbed by importer', p * tariff * (100 - pass) / 10000)],
  },
};
