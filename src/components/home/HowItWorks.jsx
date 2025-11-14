import { FaSearch, FaHandshake, FaGraduationCap } from 'react-icons/fa';

const steps = [
  {
    icon: FaSearch,
    title: 'Find Partners',
    description: 'Use our search and filter options to find study partners based on subject, location, and experience level.',
  },
  {
    icon: FaHandshake,
    title: 'Connect & Request',
    description: 'View detailed profiles and send a partnership request to start collaborating.',
  },
  {
    icon: FaGraduationCap,
    title: 'Study Together',
    description: 'Work together, share knowledge, and achieve your academic goals effectively.',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">
          How It Works
        </h2>
        <p className="text-center text-lg text-gray-600 mb-12">
          A simple, three-step process to connect with the best study partners.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center p-8 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
            >
              <div className="mb-4 flex justify-center items-center">
                <step.icon className="text-5xl text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {index + 1}. {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;