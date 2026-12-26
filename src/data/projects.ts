import { type CollectionEntry, getCollection } from "astro:content";

export type Project = CollectionEntry<"projects">;

export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection("projects");
	return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getProject(id: string): Promise<Project> {
	const project = (await getProjects()).find((candidate) => candidate.id === id);
	if (!project) throw new Error(`No project "${id}" in src/content/projects/`);
	return project;
}
