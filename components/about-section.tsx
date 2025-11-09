import AboutUs from "./about-us";
import AboutUsBanner from "./about-us-banner";
import Banner from "./banner";
import TestimonialCarousel from "./testimonial-carousel";

const AboutSection = () => {
    return(
      <div>
  <Banner title="About Us" currentPage="About Us"/>
        <AboutUs/>
        <AboutUsBanner/>
        <TestimonialCarousel/>
      </div>
      
    );
}

export default AboutSection;