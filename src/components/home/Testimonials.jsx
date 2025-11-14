import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const reviews = [
  {
    quote: "StudyMate helped me find a great programming partner. We aced the final project thanks to our collaboration!",
    name: 'Alex Johnson',
    subject: 'Computer Science',
    rating: 5,
  },
  {
    quote: "The interface is so clean and easy to use. Finding an expert in my subject was effortless.",
    name: 'Priya Sharma',
    subject: 'Literature',
    rating: 4,
  },
  {
    quote: "Highly recommended! The ability to filter by experience level saved me a lot of time.",
    name: 'Chen Wei',
    subject: 'Engineering',
    rating: 5,
  },
];

const Testimonials = () => {
    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <FaStar key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'} />
        ));
    };

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">
          What Students Say
        </h2>
        <p className="text-center text-lg text-gray-600 mb-12">
          Success stories from our global community of learners.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 flex flex-col justify-between"
            >
              <div>
                <FaQuoteLeft className="text-3xl text-primary-600 mb-4" />
                <p className="text-gray-700 italic mb-4">"{review.quote}"</p>
              </div>
              <div>
                <div className="flex text-lg mb-2">{renderStars(review.rating)}</div>
                <p className="font-bold text-gray-800">{review.name}</p>
                <p className="text-sm text-primary-600">{review.subject}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;