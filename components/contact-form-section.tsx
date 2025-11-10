"use client";
import { Phone, MapPin, Mail, Send, User, Smartphone, FileText } from "lucide-react";
import HeadingSection from "./heading-section";

const ContactFormSection = () => {
  return (
    <section className="py-16 font-barlow bg-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="flex flex-col md:flex-row items-start gap-16 lg:gap-32">
          {/* Left Content */}
          <div className="w-full md:w-[40%] text-center md:text-left">
            <HeadingSection
              text="Contact Form"
              heading="Have a Questions? Contact Us Now"
              para="Your trips just got easier – sit back and enjoy the ride. Travel on
              modern transport with the best drivers! We transport you with care
              and attention to details."
            />

            <ul className="space-y-2 text-base text-secondary-accent font-semibold pt-6 font-barlow-condensed">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-accent" />
                <span>780-462-4940</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary-accent" />
                <span>Serving Edmonton & Close Areas</span>
              </li>
              <li className="flex items-center gap-3">
                <Send className="w-4 h-4 text-primary-accent" />
                <span>support@email.address.com</span>
              </li>
            </ul>
          </div>

          {/* Right Form */}
          <div className="w-full md:w-[60%] bg-[#f3f6f7] p-8 rounded-md">
            <form className="space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full pl-9 p-3 border border-[#00000033] bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Phone number"
                    className="w-full pl-9 p-3 border border-[#00000033] bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full pl-9 p-3 border border-[#00000033] bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full pl-9 p-3 border border-[#00000033] bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <Send className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <textarea
                  rows={5}
                  placeholder="Message"
                  className="w-full pl-9 p-3 border border-[#00000033] bg-white text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary-accent"
                ></textarea>
              </div>

              {/* Button (Centered) */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="bg-primary-accent hover:bg-[#b69345] text-black text-sm uppercase px-8 py-3 transition-all"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
