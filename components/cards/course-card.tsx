import Image from 'next/image';

interface CourseCardProps {
  title: string;
  description: string;
  image: string;
  details: string[];
}

export function CourseCard({ title, description, image, details }: CourseCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative w-full h-56 bg-gray-100 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-blue-600 text-lg mb-2">{title}</h3>
        <p className="text-gray-700 text-sm mb-4 leading-relaxed">{description}</p>
        <ul className="text-xs text-gray-600 space-y-2 flex-grow">
          {details.map((detail, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-blue-600 flex-shrink-0 font-bold">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
