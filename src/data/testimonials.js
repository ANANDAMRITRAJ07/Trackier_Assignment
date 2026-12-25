export const ratings = [
  { score: '4.7/5', source: 'G2' },
  { score: '4.3/5', source: 'Capterra' },
  { score: '8/10', source: 'Trustradius' },
]

export const testimonials = [1, 2, 3, 4, 5, 6].map((number) => ({
  id: number,
  quote: `Placeholder review ${number}. A real, approved customer quote will go here, describing how the product helped their team.`,
  name: `Customer Name ${number}, Job Title, Company`,
}))