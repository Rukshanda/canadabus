interface HeadingSectionProps {
  text?: string;
  para?: string;
  heading?: string;
  mobileHeading?: string; // Optional mobile/small screen heading
}

const HeadingSection = ({ text, para, heading, mobileHeading }: HeadingSectionProps) => {
  return (
    <div className="font-barlow-condensed">
      {text && (
        <p className="text-xs uppercase leading-[19px] font-plus-jakarta-sans tracking-[5px] text-secondary-accent mb-2">
          {text}
        </p>
      )}

      {/* Desktop heading (md+) */}
      {heading && (
        <h2 className="hidden md:inline-block text-[60px] font-semibold leading-[50px] tracking-normal md:leading-[63px] md:tracking-[-2.5px] uppercase text-secondary-accent mb-8" suppressHydrationWarning={true}>
          {heading}
        </h2>
      )}

      {/* Mobile heading (below md) */}
      {(mobileHeading || heading) && (
        <h2 className="inline-block md:hidden text-[50px] font-semibold leading-[50px] tracking-[-2.5px] uppercase   text-secondary-accent mb-4" suppressHydrationWarning={true}>
          {mobileHeading ? mobileHeading : heading}
        </h2>
      )}

      {para && (
        <p className="text-base font-normal font-plus-jakarta-sans text-text-accent">
          {para}
        </p>
      )}
    </div>
  );
};

export default HeadingSection;
