'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Container } from '@/components/layout/container';
import { TestimonialCard } from '@/components/cards/testimonial-card';

interface Testimonial {
  quote: string;
  company: string;
  logo: string;
}

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const response = await fetch('/api/testimonials');
        const data = await response.json();
        setTestimonials(data);
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
        setTestimonials([
          {
            quote: 'We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.',
            company: 'ADP',
            logo: '/partners/adp.svg',
          },
          {
            quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
            company: 'Bayer',
            logo: '/partners/bayer.svg',
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  // Total "pages" — 2 cards per page
  const pageCount = Math.ceil(testimonials.length / 2);

  const handleDotClick = (page: number) => {
    setCurrentIndex(page * 2);
  };

  const currentPage = Math.floor(currentIndex / 2);

  if (isLoading) {
    return (
      <section className="py-12 md:py-20 bg-gray-50">
        <Container>
          <p className="text-center text-gray-400 animate-pulse">Loading testimonials…</p>
        </Container>
      </section>
    );
  }

  // The two cards visible for the current page
  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
  ].filter(Boolean);

  return (
    <section id="testimonials" className="py-12 md:py-20 bg-gray-50">
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Testimonials from{' '}
            <span className="text-blue-600">Our Partners</span>
          </h2>
          <p className="text-lg text-gray-600">
            What{' '}
            <span className="text-blue-600">Our Clients</span>
            {' '}Are Saying
          </p>
        </div>

        {/* Cards */}
        {testimonials.length > 0 && (
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {visibleTestimonials.map((t, i) => (
                <TestimonialCard key={`${currentIndex}-${i}`} {...t} />
              ))}
            </div>

            {/* Dot indicators only — no prev/next arrows (matches reference) */}
            {pageCount > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {Array.from({ length: pageCount }).map((_, page) => (
                  <button
                    key={page}
                    onClick={() => handleDotClick(page)}
                    aria-label={`Go to page ${page + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentPage === page
                      ? 'bg-blue-600 w-6'
                      : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
