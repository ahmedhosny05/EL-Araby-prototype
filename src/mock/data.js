export const energySeries = [
  { name: 'Mon', usage: 12.4, peak: 15.1 },
  { name: 'Tue', usage: 14.8, peak: 17.2 },
  { name: 'Wed', usage: 11.2, peak: 13.9 },
  { name: 'Thu', usage: 16.9, peak: 19.4 },
  { name: 'Fri', usage: 15.3, peak: 18.6 },
  { name: 'Sat', usage: 10.1, peak: 12.5 },
  { name: 'Sun', usage: 12.2, peak: 14.7 }
]

export const appliances = [
  {
    id: 1,
    name: 'Air Conditioner',
    status: 'Running',
    power: 1200,
    efficiency: 78,
    room: 'Living room',
    ageYears: 5,
    weeklyDelta: 22,
    insight: 'Consumes 22% more energy between 3 PM and 6 PM due to high ambient heat and frequent compressor cycling.'
  },
  {
    id: 2,
    name: 'Refrigerator',
    status: 'Idle',
    power: 180,
    efficiency: 92,
    room: 'Kitchen',
    ageYears: 8,
    weeklyDelta: 11,
    insight: 'The compressor is running longer than normal after midnight, which suggests a seal or thermostat calibration issue.'
  },
  {
    id: 3,
    name: 'Washing Machine',
    status: 'Scheduled',
    power: 500,
    efficiency: 70,
    room: 'Laundry',
    ageYears: 6,
    weeklyDelta: 12,
    insight: 'Eco mode could lower monthly consumption by 12% if cycles are moved to off-peak hours.'
  }
]

export const businessPlans = [
  {
    id: 'starter',
    title: 'Starter Pack',
    price: 199,
    utilization: 54,
    features: ['3 Appliances', 'Basic Support', 'Energy Monitoring'],
    insight: 'Best for teams with stable operating hours and light appliance load.'
  },
  {
    id: 'pro',
    title: 'Pro Pack',
    price: 399,
    utilization: 82,
    features: ['6 Appliances', 'Priority Support', 'AI Insights'],
    insight: 'Matches your current usage pattern and reduces upfront hardware pressure by 65%.'
  },
  {
    id: 'enterprise',
    title: 'Enterprise',
    price: 899,
    utilization: 91,
    features: ['Custom Bundle', 'Dedicated Manager', 'SLA'],
    insight: 'Recommended when appliance demand grows across multiple branches or peak-hour traffic expands.'
  }
]

export const aiInsightCards = [
  {
    id: 'behavior',
    category: 'Appliance Behavior',
    title: 'Refrigerator compressor activity is drifting at night',
    detail: 'The compressor has been running 17% longer than your baseline after 11 PM for four consecutive nights. That pattern is consistent with reduced insulation efficiency or a door seal issue.',
    impact: 'Potential annual cost impact: 210 EGP',
    confidence: 92,
    trend: '+17% vs baseline',
    status: 'warning'
  },
  {
    id: 'pattern',
    category: 'Usage Pattern',
    title: 'Weekend consumption is materially higher than weekdays',
    detail: 'Saturday and Sunday consumption is 19% above weekday average, mainly from kitchen and cooling appliances between 1 PM and 9 PM.',
    impact: 'Kitchen appliances = 48% of home usage',
    confidence: 89,
    trend: 'Weekend peak detected',
    status: 'info'
  },
  {
    id: 'optimization',
    category: 'Smart Optimization',
    title: 'AC comfort target can be improved without higher usage',
    detail: 'Reducing fan speed by one level after 10 PM should maintain thermal comfort while lowering compressor load by an estimated 8% overnight.',
    impact: 'Monthly savings opportunity: 140 EGP',
    confidence: 86,
    trend: 'Overnight optimization ready',
    status: 'success'
  },
  {
    id: 'legacy',
    category: 'Old Appliance Detection',
    title: 'The living room TV is behaving like a legacy unit',
    detail: 'Standby draw and startup spikes are 35% higher than comparable modern devices, which indicates older internal power management hardware.',
    impact: 'Replacement could reduce annual electricity costs by 9%',
    confidence: 81,
    trend: 'Legacy-efficiency match',
    status: 'danger'
  },
  {
    id: 'predictive',
    category: 'Predictive Insight',
    title: 'Cooling performance may need maintenance within 2 months',
    detail: 'The AC shows slower temperature recovery during afternoon spikes and a longer duty cycle than last month. This pattern often precedes filter blockage or refrigerant drift.',
    impact: 'Recommended service window: 6 to 8 weeks',
    confidence: 87,
    trend: 'Service likely soon',
    status: 'warning'
  },
  {
    id: 'financial',
    category: 'Financial Impact',
    title: 'Smart optimization already reduced monthly cost',
    detail: 'Your current automation rules saved approximately 320 EGP this month. The top 3 appliances account for 70% of the electricity bill, so targeted control will have the highest impact.',
    impact: 'Estimated bill reduction: 14%',
    confidence: 94,
    trend: 'Finance-aware insight',
    status: 'success'
  }
]

export const businessInsightCards = [
  {
    id: 'subscription',
    category: 'Subscription Optimization',
    title: 'Your current appliance package is near the best-value plan',
    detail: 'Usage and maintenance demand are now aligned with the Pro Pack. Moving to this tier would absorb current demand while keeping operating pressure low.',
    impact: 'Expected upfront cost reduction: 65%',
    confidence: 91,
    trend: 'Plan fit = 82%',
    status: 'success'
  },
  {
    id: 'growth',
    category: 'Business Growth',
    title: 'Restaurant appliance usage increased 18% this month',
    detail: 'Traffic and kitchen cycles are pushing appliance activity into the afternoon peak window. A capacity upgrade is likely before the next seasonal demand increase.',
    impact: 'Recommended upgrade package: Pro Plus',
    confidence: 88,
    trend: 'Growth detected',
    status: 'info'
  },
  {
    id: 'operations',
    category: 'Operational Efficiency',
    title: 'Maintenance requests are clustering around the same devices',
    detail: 'Two appliances are creating repeated service tickets within a 45-day window. The pattern suggests preventive maintenance will be cheaper than reactive repairs.',
    impact: 'Downtime risk reduced by 23%',
    confidence: 84,
    trend: 'Repeat service pattern',
    status: 'warning'
  },
  {
    id: 'cost',
    category: 'Cost Analysis',
    title: 'Current utilization rate is strong but approaching saturation',
    detail: 'Equipment utilization is averaging 82% during the 1 PM to 5 PM operational window. That is efficient, but branch expansion should be planned before the next demand spike.',
    impact: 'Projected operating cost reduction: 11%',
    confidence: 90,
    trend: 'Utilization watch',
    status: 'success'
  }
]

export const maintenanceSignals = [
  {
    id: 'refrigerator',
    title: 'Refrigerator service likely within 6 weeks',
    detail: 'Nighttime compressor duration has increased for 11 days. If the trend continues, cooling efficiency will drift below target.',
    confidence: 93,
    severity: 'high',
    eta: '6 weeks'
  },
  {
    id: 'washer',
    title: 'Washing machine vibration pattern is becoming inconsistent',
    detail: 'Cycle noise and load balancing behavior are outside the normal band on heavy laundry days. Bearings should be inspected during the next visit.',
    confidence: 85,
    severity: 'medium',
    eta: '2 to 3 weeks'
  }
]

export const assistantMessages = [
  {
    id: 1,
    role: 'assistant',
    title: 'Home Advisor',
    message: 'Your refrigerator, AC, and washing machine are forming a repeatable weekly pattern. I recommend checking the refrigerator seal first because it has the strongest link to your overnight energy spikes.'
  },
  {
    id: 2,
    role: 'assistant',
    title: 'Business Advisor',
    message: 'Your current business load is aligned with a growing café or restaurant profile. I would keep the Pro Pack and add one more cooling unit before summer demand pushes utilization above 90%.'
  }
]

export const assistantPrompts = [
  'Show my highest-cost appliance',
  'Predict next week\'s consumption',
  'Compare my weekend vs weekday usage'
]
