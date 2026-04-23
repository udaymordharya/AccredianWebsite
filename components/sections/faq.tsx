'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/container';
import { ChevronDown } from 'lucide-react';

import { useModal } from '@/context/ModalContext';

export function FAQSection() {
  const [activeTab, setActiveTab] = useState('about-course');
  const [expandedIndex, setExpandedIndex] = useState(0);
  const { openModal } = useModal();

  const faqs = {
    'about-course': [
      {
        question: 'What types of corporate training programs does Accredian offer?',
        answer: 'Accredian offers comprehensive corporate training programs including certificate programs, executive education, post-graduate courses, and specialized training in emerging technologies.',
      },
      {
        question: 'How are the training programs customized?',
        answer: 'We tailor all programs to your organization\'s specific goals and challenges, ensuring maximum relevance and impact.',
      },
      {
        question: 'What is the average duration of a training program?',
        answer: 'Program durations vary based on complexity and organization needs, ranging from intensive workshops to extended professional development courses.',
      },
    ],
    'about-delivery': [
      {
        question: 'Do you offer online and offline training options?',
        answer: 'Yes, we provide flexible delivery options including online, offline, and hybrid formats to suit your organization\'s preferences.',
      },
      {
        question: 'How do you measure training effectiveness?',
        answer: 'We use comprehensive metrics including participant feedback, skill assessments, behavioral changes, and business impact measurements.',
      },
    ],
    'miscellaneous': [
      {
        question: 'Can you help with bulk employee training?',
        answer: 'Yes, we specialize in training large cohorts of employees with scalable solutions and dedicated support teams.',
      },
      {
        question: 'What support do you provide after training?',
        answer: 'We provide ongoing support including mentoring, resource libraries, refresher sessions, and continuous learning pathways.',
      },
    ],
  };

  const tabNames = {
    'about-course': 'About the Course',
    'about-delivery': 'About the Delivery',
    'miscellaneous': 'Miscellaneous',
  };

  const currentFaqs = faqs[activeTab as keyof typeof faqs];

  return (
    <section id="faqs" className="py-12 md:py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {Object.entries(tabNames).map(([key, label]) => (
              <button
                key={key}
                onClick={() => {
                  setActiveTab(key);
                  setExpandedIndex(0);
                }}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:border-blue-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {currentFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === idx ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors text-left"
                >
                  <h3 className="font-semibold text-gray-900 flex-1">{faq.question}</h3>
                  <ChevronDown
                    size={20}
                    className={`text-blue-600 flex-shrink-0 ml-4 transition-transform ${
                      expandedIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedIndex === idx && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <button
              onClick={openModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
