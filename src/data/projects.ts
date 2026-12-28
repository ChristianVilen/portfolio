import { type CollectionEntry, getCollection, getEntry } from "astro:content";

export const PROJECT_IDS = ["mysli", "swolemate", "motori", "rekku"] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];
export type Project = CollectionEntry<"projects">;

export function isProjectId(id: string): id is ProjectId {
	return (PROJECT_IDS as readonly string[]).includes(id);
}

export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection("projects");
	return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getProject(id: ProjectId): Promise<Project> {
	const project = await getEntry("projects", id);
	if (!project) throw new Error(`No project "${id}" in src/content/projects/`);
	return project;
}
