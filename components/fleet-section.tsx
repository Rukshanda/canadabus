import Banner from "./banner";
import FleetCardsSection from "./fleet-cards-section";

const FleetSection = () => {
    return(
        <div>
     <Banner title="Fleets" currentPage="Fleet"/>
     <FleetCardsSection/>
        </div>
    );
}

export default FleetSection;