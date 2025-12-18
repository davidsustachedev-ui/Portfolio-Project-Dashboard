'use client'
import "@radix-ui/themes/styles.css";
import * as Dialog from '@radix-ui/react-dialog'
import { Flex, Text, Button, Grid, Card, TextField } from "@radix-ui/themes";
import { Theme } from "@radix-ui/themes";
import { useEffect, useMemo, useState } from "react";
import { wrap } from "module";

type Project = {
	id: string | number;
	title: string;
	description: string | null;
	github_url?: string | null;
};

export default function Page() {
	const [projects, setProjects] = useState<Project[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [createOpen, setCreateOpen] = useState(false);
	const [editOpen, setEditOpen] = useState(false);
	const [activeProject, setActiveProject] = useState<Project | null>(null);

	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [githubUrl, setGithubUrl] = useState("");

	const canSubmit = useMemo(() => title.trim().length > 0, [title]);

	async function fetchProjects() {
		setLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/projects", { cache: "no-store" });
			if (!res.ok) {
				const body = await res.json().catch(() => ({}));
				throw new Error(body?.error || `Failed to load projects (${res.status})`);
			}
			const data = (await res.json()) as Project[];
			setProjects(Array.isArray(data) ? data : []);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Failed to load projects");
		} finally {
			setLoading(false);
		}
	}

	async function createProject() {
		if (!canSubmit) return;
		setError(null);
		const res = await fetch("/api/projects", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				title: title.trim(),
				description: description.trim() || null,
				github_url: githubUrl.trim() || null,
			}),
		});
		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			setError(body?.error || `Create failed (${res.status})`);
			return;
		}
		setCreateOpen(false);
		setTitle("");
		setDescription("");
		setGithubUrl("");
    
		await fetchProjects();
	}

	async function updateProject() {
		if (!activeProject || !canSubmit) return;
		setError(null);
		const res = await fetch("/api/projects", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				id: activeProject.id,
				title: title.trim(),
				description: description.trim() || null,
				github_url: githubUrl.trim() || null,
			}),
		});
		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			setError(body?.error || `Update failed (${res.status})`);
			return;
		}
		setEditOpen(false);
		setActiveProject(null);
		setTitle("");
		setDescription("");
		setGithubUrl("");
		await fetchProjects();
	}

	async function deleteProject(id: Project["id"]) {
		setError(null);
		const res = await fetch("/api/projects", {
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ id }),
		});
		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			setError(body?.error || `Delete failed (${res.status})`);
			return;
		}
		await fetchProjects();
	}

	useEffect(() => {
		void fetchProjects();
	}, []);

	function openCreate() {
		setTitle("");
		setDescription("");
		setGithubUrl("");
		setCreateOpen(true);
	}

	function openEdit(p: Project) {
		setActiveProject(p);
		setTitle(p.title ?? "");
		setDescription(p.description ?? "");
		setGithubUrl(p.github_url ?? "");
		setEditOpen(true);
	}

	return (
		<Theme>
			
			<Flex 
      direction="column" 
      gap="6" 
      p="6" 
      style={{ maxWidth: "900px", margin: "0 auto" }}
      >
        
       <Flex justify={"between"} align={"center"} wrap={"wrap"} gap={"3"}>

        <Flex direction={"column"} gap = "1">
          <Text
            size = "5" weight = "bold">  Portfolio Projects
          </Text>
          <Text size = "2" color = "gray"> 
            Welcome to your Project Dashboard.
          </Text>
        </Flex>
       </Flex>



					{error ? (
						<Text color="red" size="2">
							{error}
						</Text>
					) : null}

          <Grid
						style={{ width: "100%" }}
						columns={{ initial: '1', sm: '2', md: '3' }}
						gap="4"
          >
						<Card
							asChild
							style={{
								height: 160,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								border: "2px dashed var(--gray-a6)",
								borderRadius: 12,
								cursor: "pointer",
								transition: "border-color 0.2s ease",
								userSelect: "none",
							}}
						>
							<button
								type="button"
								aria-label="Add project"
								onClick={openCreate}
								onMouseEnter={(e) => {
									(e.currentTarget.parentElement as HTMLElement | null)?.style.setProperty(
										"border-color",
										"var(--accent-a7)"
									);
								}}
								onMouseLeave={(e) => {
									(e.currentTarget.parentElement as HTMLElement | null)?.style.setProperty(
										"border-color",
										"var(--gray-a6)"
									);
								}}
								style={{
									width: "100%",
									height: "100%",
									background: "transparent",
									border: "none",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								<Text size="8" weight="bold">
									+
								</Text>
							</button>
						</Card>

						{loading ? (
							<Text size="2">Loading…</Text>
						) : (
							projects.map((p) => (
								<Card key={String(p.id)} style={{ height: 160 }}>
									<Flex direction="column" gap="3" style={{ height: "100%" }}>
										<Flex direction="column" gap="1">
											<Text weight="bold" size="3">
												{p.title}
											</Text>
											<Text size="2" color="gray" style={{ overflow: "hidden" }}>
												{p.description || "No description"}
											</Text>
											{p.github_url ? (
												<Text size="2">
													<a
														href={p.github_url}
														target="_blank"
														rel="noreferrer"
														style={{ color: "var(--accent-9)" }}
													>
														GitHub
													</a>
												</Text>
											) : null}
										</Flex>
										<Flex mt="auto" justify="end" gap="2">
											<Button variant="soft" onClick={() => openEdit(p)}>
												Edit
											</Button>
											<Button color="red" variant="soft" onClick={() => void deleteProject(p.id)}>
												Delete
											</Button>
										</Flex>
									</Flex>
								</Card>
							))
						)}
          </Grid>

					<Dialog.Root open={createOpen} onOpenChange={setCreateOpen}>
						<Dialog.Portal>
							<Dialog.Overlay
								style={{
									position: "fixed",
									inset: 0,
									background: "rgba(0,0,0,0.45)",
								}}
							/>
							<Dialog.Content
                
								className="dialogContent"
								style={{
									position: "fixed",
									top: "50%",
									left: "50%",
									transform: "translate(-50%, -50%)",
									background: "white",
									borderRadius: 12,
									padding: 16,
									width: "min(520px, calc(100vw - 32px))",
								}}
							>
								<Text weight="bold" size="4">
									Add Project
								</Text>
								<Flex direction="column" gap="3" mt="3">
									<TextField.Root
										placeholder="Title"
										value={title}
										onChange={(e) => setTitle(e.target.value)}
									/>
									<TextField.Root
										placeholder="Description"
										value={description}
										onChange={(e) => setDescription(e.target.value)}
									/>
                  
									<TextField.Root
										placeholder="GitHub URL (https://...)"
										value={githubUrl}
										onChange={(e) => setGithubUrl(e.target.value)}
									/>
									<Flex justify="end" gap="3" mt="2" className="dialogActions">
										<Dialog.Close asChild>
											<Button variant="surface" color="gray" className="btnCancel">
												Cancel
											</Button>
										</Dialog.Close>
										<Button
											color="green"
											disabled={!canSubmit}
											onClick={() => void createProject()}
											className="btnPrimary"
										>
											Create
										</Button>
									</Flex>
								</Flex>
							</Dialog.Content>
						</Dialog.Portal>
					</Dialog.Root>

					<Dialog.Root open={editOpen} onOpenChange={setEditOpen}>
						<Dialog.Portal>
							<Dialog.Overlay
								style={{
									position: "fixed",
									inset: 0,
									background: "rgba(0,0,0,0.45)",
								}}
							/>
							<Dialog.Content
								className="dialogContent"
								style={{
									position: "fixed",
									top: "50%",
									left: "50%",
									transform: "translate(-50%, -50%)",
									background: "white",
									borderRadius: 12,
									padding: 16,
									width: "min(520px, calc(100vw - 32px))",
								}}
							>
								<Text weight="bold" size="4">
									Edit Project
								</Text>
								<Flex direction="column" gap="3" mt="3">
									<TextField.Root
										placeholder="Title"
										value={title}
										onChange={(e) => setTitle(e.target.value)}
									/>
									<TextField.Root
										placeholder="Description"
										value={description}
										onChange={(e) => setDescription(e.target.value)}
									/>
									<TextField.Root
										placeholder="GitHub URL (https://...)"
										value={githubUrl}
										onChange={(e) => setGithubUrl(e.target.value)}
									/>
									<Flex justify="end" gap="3" mt="2" className="dialogActions">
										<Dialog.Close asChild>
											<Button
												variant="surface"
												color="gray"
												className="btnCancel"
												onClick={() => {
													setEditOpen(false);
													setActiveProject(null);
												}}
											>
												Cancel
											</Button>
										</Dialog.Close>
										<Button
											color="blue"
											disabled={!canSubmit}
											onClick={() => void updateProject()}
											className="btnPrimary"
										>
											Save
										</Button>
									</Flex>
								</Flex>
							</Dialog.Content>
						</Dialog.Portal>
					</Dialog.Root>
			</Flex>
		</Theme>
	);
}