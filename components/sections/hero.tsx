"use client";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { useModal } from '@/context/ModalContext';

export function HeroSection() {
  const { openModal } = useModal();

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 via-white to-white">
      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Next-Gen <span className="text-blue-600">Expertise</span>
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                For Your <span className="text-blue-600">Enterprise</span>
              </h1>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-xl">
              Cultivate high-performance teams through expert learning.
            </p>

            {/* Features with checkmarks */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-gray-800 font-medium">Tailored Solutions</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-gray-800 font-medium">Industry Insights</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-gray-800 font-medium">Expert Guidance</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button
                onClick={openModal}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 text-lg font-semibold rounded-lg transition-all"
              >
                Enquire Now
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-[550px] flex items-center justify-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-XBTRSF0EYk7x8IN0ItkHEt6alXXGXV.png"
              alt="Business professionals - woman with laptop and man in business attire"
              width={500}
              height={550}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
