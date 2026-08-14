interface Props {
  title: string;
  subtitle: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: Props) {
  return (
    <div className="text-center mb-16">
      <p className="uppercase tracking-[5px] text-[#00E5FF] text-sm">
        {subtitle}
      </p>

      <h2 className="text-5xl font-bold mt-3 bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
        {title}
      </h2>
    </div>
  );
}