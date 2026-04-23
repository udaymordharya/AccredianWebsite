import { Container } from '@/components/layout/container';
import { CourseCard } from '@/components/cards/course-card';

export function CourseSegmentationSection() {
  const courses = [
    {
      title: 'Program Specific',
      description: 'Certificate, Executive, Post Graduate Certificate',
      image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/project-management-v2.webp',
      details: [
        'Certificate programs',
        'Executive education',
        'Post-graduate courses',
      ],
    },
    {
      title: 'Industry Specific',
      description: 'IT, Healthcare, Retail, Finance, Education, Manufacturing',
      image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/digital-transformation-v2.webp',
      details: [
        'IT & Technology',
        'Healthcare & Life Sciences',
        'Financial Services',
        'Retail & E-commerce',
      ],
    },
    {
      title: 'Topic Specific',
      description: 'Machine Learning, Design, Analytics, Cybersecurity, Cloud',
      image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/data-science-v2.webp',
      details: [
        'Machine Learning',
        'Cloud Computing',
        'Data Analytics',
        'Cybersecurity',
      ],
    },
    {
      title: 'Level Specific',
      description: 'Senior Leadership, Mid-Career Professionals, Freshers',
      image: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/senior-management-v2.webp',
      details: [
        'Senior Leadership',
        'Mid-Career Development',
        'Entry-level programs',
        'Career transition support',
      ],
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tailored <span className="text-blue-600">Course Segmentation</span>
          </h2>
          <p className="text-lg text-gray-600">
            Explore Custom-fit Courses Designed to Address Every Professional Focus
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <CourseCard key={idx} {...course} />
          ))}
        </div>
      </Container>
    </section>
  );
}
