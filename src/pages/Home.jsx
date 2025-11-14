import Banner from '../components/home/Banner';
import TopPartners from '../components/home/TopPartners';
import HowItWorks from '../components/home/HowItWorks';
import Testimonials from '../components/home/Testimonials';
import ThemeToggle from '../components/common/ThemeToggle'; // Will create this later

const Home = () => {
  return (
    <>
      {/* <ThemeToggle /> - Add theme toggle here or in Header */}
      <Banner />
      <TopPartners />
      <HowItWorks />
      <Testimonials />
    </>
  );
};

export default Home;