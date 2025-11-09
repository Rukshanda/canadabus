import AboutUs from "./about-us";
import AboutUsBanner from "./about-us-banner";
import Banner from "./banner";

const AboutSection = () => {
    return(
      <div>
  <Banner title="About Us" currentPage="About Us"/>
        <AboutUs/>
        <AboutUsBanner/>
      </div>
      
    );
}

export default AboutSection;