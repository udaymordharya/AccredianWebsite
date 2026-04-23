import { Container } from '@/components/layout/container';
import { BarChart3, SquareCheckBig, Play } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: 'Skill Gap Analysis',
      description: 'Assess team skill gaps and developmental needs.',
      icon: BarChart3,
    },
    {
      number: 2,
      title: 'Customized Training Plan',
      description: 'Create a tailored roadmap addressing organizational goals.',
      icon: SquareCheckBig,
    },
    {
      number: 3,
      title: 'Flexible Program Delivery',
      description: 'Deliver adaptable programs aligned with industry and organizational needs.',
      icon: Play,
    },
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-20 bg-gradient-to-br from-blue-50 to-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How We <span className="text-blue-600">Deliver Results</span> That Matter?
          </h2>
          <p className="text-lg text-gray-600">
            A Structured Three-Step Approach to Skill Development
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <div key={step.number} className="relative">
                  {/* Card */}
                  <div className="bg-white border-2 border-blue-200 rounded-lg p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow h-full">
                    {/* Number badge */}
                    <div className="absolute -top-6 left-8 w-12 h-12 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center font-bold text-blue-600 text-lg">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mt-6">
                      <IconComponent size={32} className="text-blue-600" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </div>

                  {/* Connecting arrow (desktop only) */}
                  {idx < steps.length - 1 && (
                    <div className="hidden md:flex absolute -right-6 top-1/2 transform -translate-y-1/2 items-center justify-center">
                      <svg
                        className="w-8 h-1 text-blue-300"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
