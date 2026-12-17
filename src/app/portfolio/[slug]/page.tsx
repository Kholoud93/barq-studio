import { notFound } from "next/navigation";
import { ProjectDetailContent } from "@/components/pages/project-detail-content";
import { CaseStudyJsonLd } from "@/components/shared/json-ld";
import { projects, getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/lib/metadata";
import { createMetadata } from "@/lib/metadata";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return createMetadata({
    title: project.seoTitle ?? project.title,
    description: project.seoDescription ?? project.description,
    absoluteTitle: Boolean(project.seoTitle),
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {(project.kind === "client" || project.kind === "product") && (
        <CaseStudyJsonLd
          name={project.seoTitle ?? project.title}
          description={project.seoDescription ?? project.description}
          url={`${siteConfig.url}/portfolio/${project.slug}`}
          image={`${siteConfig.url}${project.image}`}
          about={project.title}
          aboutUrl={project.externalUrl}
          year={project.year}
          serviceType={project.kind === "client" ? project.category : undefined}
        />
      )}
      <ProjectDetailContent project={project} />
    </>
  );
}
