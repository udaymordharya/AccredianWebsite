import { NextResponse } from 'next/server';

const testimonials = [
  {
    quote: 'We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.',
    company: 'ADP',
    logo: '/partners/adp.svg',
  },
  {
    quote: 'Accredian\'s commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.',
    company: 'Bayer',
    logo: '/partners/bayer.svg',
  },
];

export async function GET() {
  return NextResponse.json(testimonials);
}
