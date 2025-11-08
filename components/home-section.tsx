import HomeBanner from "./home-banner";
import Service from "./service-section";
import StatsSection from "./stats-section";
import ServiceAreaSection from "./service-area-section";
import HomeVehicalsSection from "./home-vehicals-section";
import BenefitsSection from "./benefits-section";
 
const HomeSection = () => {

    return (
        <>
            <HomeBanner/>
            <Service/>
            <StatsSection/>
            <ServiceAreaSection/>
            <HomeVehicalsSection/>
            <BenefitsSection/>
        </>
     );
}

export default HomeSection