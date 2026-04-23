import { Container } from '@/components/layout/container';
import { FeatureCard } from '@/components/cards/feature-card';

export function FeaturesSection() {
  const features = [
    {
      title: 'Tailored Solutions',
      description: 'Programs customized to your organization\'s goals and challenges.',
      icon: '🎯',
    },
    {
      title: 'Industry Insights',
      description: 'Proprietary methods for impactful, application-driven results.',
      icon: '💡',
    },
    {
      title: 'Expert Guidance',
      description: 'Learn from industry leaders with real-world success.',
      icon: '👨‍💼',
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-blue-600">Accredian</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We deliver comprehensive training solutions that transform your organization
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} icon={feature.icon} />
          ))}
        </div>
      </Container>
    </section>
  );
}
