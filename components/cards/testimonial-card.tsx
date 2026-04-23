import Image from 'next/image';

interface TestimonialCardProps {
  quote: string;
  company: string;
  logo: string;
}

export function TestimonialCard({ quote, company, logo }: TestimonialCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col gap-6 h-full">
      {/* Logo top-left */}
      <div className="relative w-24 h-12 flex-shrink-0">
        <Image
          src={logo}
          alt={company}
          fill
          className="object-contain object-left"
        />
      </div>

      {/* Quote */}
      <p className="text-gray-700 text-sm leading-relaxed flex-1">
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
}
