import { Container } from '@/components/layout/container';
import { Monitor, MonitorX, GraduationCap, BriefcaseBusiness } from 'lucide-react';

const audiences = [
  {
    Icon: Monitor,
    title: 'Tech Professionals',
    description: 'Enhance expertise, embrace tech, drive innovation.',
  },
  {
    Icon: MonitorX,
    title: 'Non-Tech Professionals',
    description: 'Adapt digitally, collaborate in tech environments.',
  },
  {
    Icon: GraduationCap,
    title: 'Emerging Professionals',
    description: 'Develop powerful skills for rapid career growth.',
  },
  {
    Icon: BriefcaseBusiness,
    title: 'Senior Professionals',
    description: 'Strengthen leadership, enhance strategic decisions.',
  },
];

export function SkillEnhancementSection() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <Container>
        {/* Blue card — full width, rounded corners */}
        <div className="bg-blue-600 rounded-2xl px-8 py-12 md:px-16 md:py-16">

          {/* Top label + heading */}
          <p className="text-blue-200 text-sm font-medium mb-2">Who Should Join?</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">
            Strategic Skill Enhancement
          </h2>

          {/* 2 × 2 grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-10">
            {audiences.map(({ Icon, title, description }) => (
              <div key={title} className="flex flex-col gap-3">
                <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                <h3 className="text-white font-bold text-lg leading-snug">{title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
