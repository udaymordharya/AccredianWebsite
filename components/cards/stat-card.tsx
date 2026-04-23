interface StatCardProps {
  number: string;
  label: string;
}

export function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="flex flex-col items-center text-center w-full px-4">
      <div className="inline-block bg-blue-100 text-blue-600 px-8 py-2.5 rounded-full font-bold text-2xl mb-4">
        {number}
      </div>
      <p className="text-gray-900 font-medium text-sm leading-relaxed max-w-[220px]">
        {label}
      </p>
    </div>
  );
}
