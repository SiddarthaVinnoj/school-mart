import { useEffect, useState } from 'react';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { FaQuestionCircle } from 'react-icons/fa';
import { getFaqs } from '../api/contentApi';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        setLoading(true);
        const { data } = await getFaqs();
        setFaqs(data);
        setError(null);
      } catch (err) {
        console.error('Error loading FAQs:', err);
        setError('Unable to load FAQs.');
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
            <FaQuestionCircle className="text-white text-3xl" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about SchoolMart
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-600">Loading FAQs...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">{error}</div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 group"
                >
                  <span className="font-semibold text-lg text-gray-800 pr-8 group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 group-hover:bg-blue-600 transition-all duration-300 ${
                    openIndex === index ? 'bg-blue-600' : ''
                  }`}>
                    {openIndex === index ? (
                      <HiChevronUp className={`text-xl ${
                        openIndex === index ? 'text-white' : 'text-blue-600'
                      } group-hover:text-white transition-colors`} />
                    ) : (
                      <HiChevronDown className="text-xl text-blue-600 group-hover:text-white transition-colors" />
                    )}
                  </div>
                </button>

                <div className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl">
          <p className="text-lg text-gray-700 mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
