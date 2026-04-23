import Image from 'next/image';
import { Container } from '@/components/layout/container';

const partners = [
  { name: 'Reliance Industries', logo: '/partners/rel.png' },
  { name: 'HCL', logo: '/partners/hcl.png' },
  { name: 'IBM', logo: '/partners/ibm.png' },
  { name: 'CRIF', logo: '/partners/crif.png' },
  { name: 'ADP', logo: '/partners/adp.svg' },
  { name: 'Bayer', logo: '/partners/bayer.svg' },
];

// Duplicate the list so the marquee loops without a visible gap
const allLogos = [...partners, ...partners];

export function PartnersSection() {
  return (
    <section id="clients" className="py-12 md:py-20 bg-white overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Proven <span className="text-blue-600">Partnerships</span>
          </h2>
          <p className="text-lg text-gray-600">
            Successful Collaborations With the{' '}
            <span className="text-blue-600">Industry&apos;s Best</span>
          </p>
        </div>
      </Container>

      {/* Full-width marquee track (no Container so it bleeds edge-to-edge) */}
      <div className="relative w-full">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10
                        bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10
                        bg-gradient-to-l from-white to-transparent" />

        <div className="flex items-center marquee-track gap-16">
          {allLogos.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex-shrink-0 flex items-center justify-center px-4"
            >
              <div className="relative w-28 h-16 md:w-36 md:h-20">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
