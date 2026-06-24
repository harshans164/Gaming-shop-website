import { ProjectCard } from "@/components/sub/project-card";
import { FEATURED_PRODUCTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="drops"
      className="flex flex-col items-center justify-center py-20 px-6"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-8 text-center">
        Featured Cosmic Drops
      </h1>
      <p className="max-w-3xl text-center text-gray-300 mb-14">
        A storefront spotlight for the accessories that anchor the Orbital
        Arcade brand: responsive, cinematic, and made to look premium inside
        the same 3D universe as the rest of the site.
      </p>
      <div className="h-full w-full max-w-6xl flex flex-col md:flex-row gap-10">
        {FEATURED_PRODUCTS.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            description={project.description}
            price={project.price}
            tag={project.tag}
          />
        ))}
      </div>
    </section>
  );
};
