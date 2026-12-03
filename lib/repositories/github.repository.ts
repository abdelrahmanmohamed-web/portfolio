// Call GitHub API
// Get repositories for configured user
// Return raw Repository[]

import type { Endpoints } from "@octokit/types";
import { Octokit } from "octokit";

type Repo = Endpoints["GET /users/{username}/repos"]["response"]["data"][0];

export default async function getRepositories(): Promise<Repo[]> {
  const username = process.env.GITHUB_USERNAME;
  if (!username) {
    return [];
  }

  try {
    const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
    const repos = await octokit.paginate("GET /users/{username}/repos", {
      username,
    });
    return repos;
  } catch (error) {
    console.error("Failed to fetch GitHub repositories:", error);
    return [];
  }
}

export async function getRepositoryReadme(
  repoName: string,
): Promise<string | null> {
  const owner = process.env.GITHUB_USERNAME;
  if (!owner) {
    return null;
  }

  try {
    const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
    const response = await octokit.request("GET /repos/{owner}/{repo}/readme", {
      owner,
      repo: repoName,
      mediaType: { format: "raw" },
    });
    return typeof response.data === "string" ? response.data : null;
  } catch (error) {
    console.error(`Failed to fetch README for ${repoName}:`, error);
    return null;
  }
}
