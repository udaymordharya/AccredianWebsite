import { Container } from '@/components/layout/container';
import { StatCard } from '@/components/cards/stat-card';

export function StatsSection() {
  const stats = [
    {
      number: '10K+',
      label: 'Professionals Trained For Exceptional Career Success',
    },
    {
      number: '200+',
      label: 'Sessions Delivered With Unmatched Learning Excellence',
    },
    {
      number: '5K+',
      label: 'Active Learners Engaged In Dynamic Courses',
    },
  ];

  return (
    <section id="stats" className="py-12 md:py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="text-lg text-gray-600 font-medium">
            The Numbers Behind <span className="text-blue-600">Our Success</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 max-w-5xl mx-auto">
          {stats.map((stat, idx) => (
            <div key={idx} className="relative flex justify-center">
              <StatCard {...stat} />
              {idx !== stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-20 w-px bg-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
