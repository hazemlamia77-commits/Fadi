export default function SectionHeading({
  kicker,
  title,
  desc,
  center = true,
}: {
  kicker: string;
  title: React.ReactNode;
  desc?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <span className="section-kicker">
        <span className="inline-block h-px w-8 bg-gold/70" />
        {kicker}
        <span className="inline-block h-px w-8 bg-gold/70" />
      </span>
      <h2 className="font-kufi text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {desc && <p className="mt-4 text-base leading-8 text-neutral-400">{desc}</p>}
    </div>
  );
}
