import Image from "next/image";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  price: string;
  tag: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  price,
  tag,
}: ProjectCardProps) => {
  return (
    <div className="relative overflow-hidden rounded-[28px] shadow-lg border border-[#2A0E61] bg-[#090714cc] backdrop-blur-md">
      <Image
        src={src}
        alt={title}
        width={1000}
        height={1000}
        className="w-full object-cover"
      />

      <div className="relative p-4">
        <div className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-cyan-200">
          {tag}
        </div>
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-gray-300">{description}</p>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-2xl font-semibold text-white">{price}</span>
          <button className="rounded-full border border-[#7042F88B] px-4 py-2 text-sm text-white transition hover:bg-[#7042F833]">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
