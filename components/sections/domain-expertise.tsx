import { Container } from '@/components/layout/container';
import {
  Lightbulb,
  Brain,
  Users,
  BarChart2,
  Settings2,
  Globe,
  CreditCard,
} from 'lucide-react';

const domains = [
  { Icon: Lightbulb,  title: 'Product & Innovation Hub' },
  { Icon: Brain,      title: 'Gen-AI Mastery'            },
  { Icon: Users,      title: 'Leadership Elevation'      },
  { Icon: BarChart2,  title: 'Tech & Data Insights'      },
  { Icon: Settings2,  title: 'Operations Excellence'     },
  { Icon: Globe,      title: 'Digital Enterprise'        },
  { Icon: CreditCard, title: 'Fintech Innovation Lab'    },
];

export function DomainExpertiseSection() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <Container>
        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Our <span className="text-blue-600">Domain Expertise</span>
          </h2>
          <p className="text-lg text-gray-600">
            <span className="text-blue-600">Specialized Programs</span>{' '}
            Designed to Fuel Innovation
          </p>
        </div>

        {/* GRID — 3 cols; last card centered via col-start on lg */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {domains.map(({ Icon, title }, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center gap-4 py-10 px-6
                          bg-white border border-gray-200 rounded-xl shadow-sm
                          hover:shadow-md hover:-translate-y-0.5
                          transition-all duration-200 text-center
                          ${idx === 6 ? 'sm:col-start-1 lg:col-start-2' : ''}`}
            >
              <Icon className="w-12 h-12 text-blue-600" strokeWidth={1.5} />
              <h3 className="font-bold text-gray-900 text-base leading-snug">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
