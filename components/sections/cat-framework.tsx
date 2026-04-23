import { Container } from '@/components/layout/container';

export function CATFrameworkSection() {
  return (
    <section
      id="cat"
      className="py-16 md:py-24 bg-gradient-to-b from-[#eef3f8] to-white"
    >
      <Container>

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            The <span className="text-blue-600">CAT Framework</span>
          </h2>
          <p className="text-gray-600 mt-3 text-sm md:text-lg">
            Our Proven Approach to{" "}
            <span className="text-blue-600">Learning Excellence</span>
          </p>
        </div>

        {/* SVG IMAGE */}
        <div className="flex justify-center">
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/catV2.svg"
            alt="CAT Framework"
            className="w-full max-w-5xl"
          />
        </div>

      </Container>
    </section>
  );
}