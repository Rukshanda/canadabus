import HomeBanner from "./home-banner";
import Service from "./service-section";
import StatsSection from "./stats-section";
import ServiceAreaSection from "./service-area-section";
import HomeVehicalsSection from "./home-vehicals-section";
import BenefitsSection from "./benefits-section";
 import TestimonialCarousel from "./testimonial-carousel";
 
const HomeSection = () => {

    return (
        <>
            <HomeBanner/>
            <Service/>
            <StatsSection/>
            <ServiceAreaSection/>
            <HomeVehicalsSection/>
            <BenefitsSection/>
             <TestimonialCarousel/>
        </>
     );
}

export default HomeSection