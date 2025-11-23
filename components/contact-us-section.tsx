import Banner from "./banner";
import ContactFormSection from "./contact-form-section";
import Map from "./map";

const ContactUsSection = () =>{
    return(
        <div>
            <Banner title="Contact Us" currentPage="Contact Us"/>
    <ContactFormSection/>
        </div>
    );
}

export default ContactUsSection;