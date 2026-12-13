import {
  GITHUB_WORKS_SNAPSHOT,
  classifyRepoCategory,
  getCategoryLabel,
} from "@/utils/worksData";

const GITHUB_USER = "shresth2405";

export async function GET() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "Shresth-Portfolio-Batcomputer",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API responded with ${res.status}`);
    }

    const rawRepos = await res.json();
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      throw new Error("Empty GitHub repository list");
    }

    const snapshotMap = new Map(
      GITHUB_WORKS_SNAPSHOT.map((item) => [item.name.toLowerCase(), item])
    );

    const works = rawRepos.map((repo) => {
      const fallback = snapshotMap.get((repo.name || "").toLowerCase());
      const category = classifyRepoCategory(repo);

      return {
        name: repo.name,
        description:
          repo.description ||
          fallback?.description ||
          `${repo.language || "Software"} repository on GitHub.`,
        language: repo.language || fallback?.language || "Code",
        url: repo.html_url,
        homepage: repo.homepage || fallback?.homepage || null,
        fork: Boolean(repo.fork),
        updatedAt: repo.updated_at,
        category,
        categoryLabel: getCategoryLabel(category),
      };
    });

    return Response.json({ source: "github-live", username: GITHUB_USER, works });
  } catch {
    return Response.json({
      source: "snapshot",
      username: GITHUB_USER,
      works: GITHUB_WORKS_SNAPSHOT,
    });
  }
}
