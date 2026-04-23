import { Container } from '@/components/layout/container';

export function AccredianEdgeSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>

        {/* HEADER */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            The <span className="text-blue-600">Accredian Edge</span>
          </h2>
          <p className="text-gray-600 mt-2 text-sm md:text-lg">
            Key Aspects of Our Strategic Training
          </p>
        </div>

        {/* DESKTOP */}
        <div className="hidden md:block">
          <img
            src="/partners/accredian-edge-desktop.png"
            alt="Accredian Edge Desktop"
            className="w-full max-w-6xl mx-auto"
          />
        </div>

        {/* MOBILE */}
        <div className="block md:hidden">
          <img
            src="/partners/accredian-edge-mobile.png"
            alt="Accredian Edge Mobile"
            className="w-full max-w-sm mx-auto"
          />
        </div>

      </Container>
    </section>
  );
}