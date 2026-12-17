import Image from "next/image";
import { notFound } from "next/navigation";
import ProjectHero from "@/components/projects/ProjectHero";
import TechnicalArchitecture from "@/components/projects/TechnicalArchitecture";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects
    .filter((p) =>
      ["invoice-checker", "careerpilot-ai", "iimbx-course-helpdesk", "aivoa-ai"].includes(
        p.id
      )
    )
    .map((p) => ({ slug: p.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0F172A] text-white">
      <ProjectHero
        title={project.title}
        subtitle={project.solution}
        image={project.image}
        github={project.github}
        demo={project.liveDemo || project.demo}
        status={project.status}
        backendUrl={project.backendUrl}
        apiDocsUrl={project.apiDocsUrl}
        safetyNote={project.safetyNote}
      />

      {/* Problem & Solution */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-amber-500/20 bg-amber-500/5 p-8">
            <h2 className="mb-4 text-2xl font-bold text-amber-400">
              Problem Statement
            </h2>
            <p className="text-base leading-relaxed text-gray-300">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-8">
            <h2 className="mb-4 text-2xl font-bold text-cyan-400">
              Implemented Solution
            </h2>
            <p className="text-base leading-relaxed text-gray-300">
              {project.caseStudy.solution}
            </p>
          </div>
        </div>
      </section>

      {/* Technical Architecture */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <TechnicalArchitecture
          projectTitle={project.title}
          nodes={project.caseStudy.architectureNodes}
          summary={project.caseStudy.architectureSummary}
        />
      </section>

      {/* Tech Stack */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">Tech Stack</h2>
        <div className="flex flex-wrap gap-3">
          {project.caseStudy.technologyStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-cyan-500 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">Key Features</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {project.keyFeatures.map((feature) => (
            <div
              key={feature}
              className="rounded-2xl border border-cyan-500/20 bg-white/5 p-6 text-gray-200"
            >
              ✓ {feature}
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots */}
      {project.gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <h2 className="mb-8 text-4xl font-bold">Screenshots</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {project.gallery.map((img, idx) => (
              <div
                key={img}
                className="overflow-hidden rounded-2xl border border-cyan-500/20 shadow-xl"
              >
                <Image
                  src={img}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  width={1280}
                  height={720}
                  className="w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
