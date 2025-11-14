"use client";

import { useState } from "react";
import { Phone, MapPin, Mail, Send, User, Smartphone, FileText } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import HeadingSection from "./heading-section";

export const sendContact = async (payload: {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}) => {
  const res = await fetch("/api/contact-form", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || "Something went wrong");
  }

  return res.json(); // { success: true }
};


const ContactFormSection = () => {
 const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

    const contactMutation = useMutation({
    mutationFn: sendContact,
  });

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await contactMutation.mutateAsync({
        name,
        phone,
        email,
        subject,
        message,
      });

      if (result.success) {
        setName("");
        setPhone("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="py-16 font-barlow bg-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="flex flex-col md:flex-row items-start gap-16 lg:gap-32">
          {/* Left Content */}
          <div className="w-full md:w-[40%] text-center md:text-left">
            <HeadingSection
              text="Contact Form"
              heading="Have a Questions? Contact Us Now"
              para="Your trips just got easier – sit back and enjoy the ride. Travel on modern transport with the best drivers! We transport you with care and attention to details."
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
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-9 p-3 border border-secondary-accent bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full pl-9 p-3 border border-secondary-accent bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-9 p-3 border border-secondary-accent bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    className="w-full pl-9 p-3 border border-secondary-accent bg-white text-sm focus:outline-none focus:ring-1 focus:ring-primary-accent"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <Send className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <textarea
                  rows={5}
                  placeholder="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full pl-9 p-3 border border-secondary-accent bg-white text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary-accent"
                ></textarea>
              </div>

              {/* Error / Success Messages */}
              {contactMutation.error && <p className="text-red-500 text-sm">{contactMutation.error.message}</p>}
              {contactMutation.isSuccess && <p className="text-green-500 text-sm">Message sent successfully!</p>}

              {/* Button (Centered) */}
              <div className="flex justify-center pt-2">
                              <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className={`bg-primary-accent hover:bg-primary-accent/90 text-black text-sm uppercase px-8 py-3 transition-all ${
                    contactMutation.isPending
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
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
