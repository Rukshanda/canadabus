// components/ResponsiveMap.tsx
"use client";
import React from "react";

const Map: React.FC<{ src?: string }> = ({
  src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217897.62046167525!2d72.9244860147863!3d31.423759041921016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392242a895a55ca9%3A0xdec58f88932671c6!2sFaisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1762503759683!5m2!1sen!2s"
}) => {
  return (
    <div className="w-full mx-auto md:min-h-[70vh]">
      {/* Aspect ratio wrapper: 56.25% = 16:9 */}
      <div style={{ position: "relative", paddingTop: "56.25%" }}>
        <iframe
          src={src}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Faisalabad location map"
        />
      </div>
    </div>
  );
};

export default Map;
