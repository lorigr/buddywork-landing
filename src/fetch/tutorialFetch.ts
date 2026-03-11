import { Tutorial } from "@/components/sysytem/TutorialsEditor";

export async function getTutorials(): Promise<Tutorial[]> {
  const response = await fetch("/api/tutorials", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tutorials");
  }

  return response.json();
}

export async function createTutorial(
  tutorial: Omit<Tutorial, "id">,
): Promise<Tutorial> {
  const response = await fetch("/api/tutorials", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tutorial),
  });

  if (!response.ok) {
    throw new Error("Failed to create tutorial");
  }

  return response.json();
}

export async function updateTutorial(
  id: string,
  tutorial: Partial<Tutorial>,
): Promise<Tutorial> {
  const response = await fetch(`/api/tutorials`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id,
      ...tutorial,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update tutorial");
  }

  return response.json();
}

export async function deleteTutorial(id: string): Promise<void> {
  const response = await fetch(`/api/tutorials`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });

  if (!response.ok) {
    throw new Error("Failed to delete tutorial");
  }
}
