export interface ReadmeHeading {
  id: string;
  text: string;
  level: number;
}

export interface ParsedReadme {
  cleanedMarkdown: string;
  headings: ReadmeHeading[];
}

const EXCLUDED_SECTION_PATTERNS: RegExp[] = [
  /\bgetting\s+started\b/i,
  /\binstallation\b/i,
  /\blocal\s+setup\b/i,
  /\bsetup\b/i,
  /\benvironment\s+variables\b/i,
  /\benv\s+variables\b/i,
  /\bauthors?\b/i,
  /\blicense\b/i,
  /\blive\s+demo\b/i,
];

/**
 * Strips inline markdown syntax and HTML tags to produce plain heading text.
 */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_~]/g, "")
    .trim();
}

/**
 * Converts heading text into a URL-safe, deterministic anchor ID.
 * Shared between README heading extraction and the Markdown renderer.
 */
export function slugify(text: string): string {
  return stripInlineMarkdown(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function getCodeFenceToggle(
  line: string,
  activeFence: { char: string; length: number } | null,
): { char: string; length: number } | null {
  const match = line.match(/^\s*(`{3,}|~{3,})/);
  if (!match) return activeFence;

  const fence = match[1];
  const char = fence[0];
  const length = fence.length;

  if (!activeFence) {
    return { char, length };
  }

  if (
    activeFence.char === char &&
    length >= activeFence.length &&
    /^\s*(`{3,}|~{3,})\s*$/.test(line)
  ) {
    return null;
  }

  return activeFence;
}

function transformOutsideCodeBlocks(
  markdown: string,
  transform: (prose: string) => string,
): string {
  const lines = markdown.split("\n");
  const segments: Array<{ isCode: boolean; lines: string[] }> = [];
  let activeFence: { char: string; length: number } | null = null;
  let currentSegment: { isCode: boolean; lines: string[] } = {
    isCode: false,
    lines: [],
  };

  for (const line of lines) {
    const nextFence = getCodeFenceToggle(line, activeFence);
    if (nextFence !== activeFence) {
      if (activeFence === null) {
        if (currentSegment.lines.length > 0) {
          segments.push(currentSegment);
        }
        currentSegment = { isCode: true, lines: [line] };
      } else {
        currentSegment.lines.push(line);
        segments.push(currentSegment);
        currentSegment = { isCode: false, lines: [] };
      }
      activeFence = nextFence;
      continue;
    }

    currentSegment.lines.push(line);
  }

  if (currentSegment.lines.length > 0) {
    segments.push(currentSegment);
  }

  return segments
    .map((segment) =>
      segment.isCode
        ? segment.lines.join("\n")
        : transform(segment.lines.join("\n")),
    )
    .join("\n");
}

function isScreenshotUrl(url: string): boolean {
  const cleanUrl = url.trim().split(/[?#]/)[0];
  return /screenshot\.png$/i.test(cleanUrl);
}

function isBadgeUrl(url: string): boolean {
  return /shields\.io/i.test(url);
}

function extractHtmlAttribute(tag: string, attrName: string): string {
  const match = tag.match(
    new RegExp(
      `\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
      "i",
    ),
  );
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim();
}

function cleanHtmlAndImages(markdown: string): string {
  return transformOutsideCodeBlocks(markdown, (prose) =>
    prose
      // Remove centered HTML wrapper blocks (e.g., <p align="center">...</p>)
      .replace(/<p\b[^>]*\balign=["']?center["']?[^>]*>[\s\S]*?<\/p>/gi, "")
      // Convert standalone <img> tags to Markdown or remove Screenshot/badge images
      .replace(/<img\b[^>]*>/gi, (tag) => {
        const src = extractHtmlAttribute(tag, "src");
        if (!src || isScreenshotUrl(src) || isBadgeUrl(src)) {
          return "";
        }
        const alt = extractHtmlAttribute(tag, "alt");
        return `![${alt}](${src})`;
      })
      // Remove linked Markdown Screenshot images: [![alt](...Screenshot.png)](url)
      .replace(
        /\[!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)\]\([^)]*\)/gi,
        (match, src: string) => (isScreenshotUrl(src) ? "" : match),
      )
      // Remove standalone Markdown Screenshot images: ![alt](...Screenshot.png)
      .replace(
        /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/gi,
        (match, src: string) => (isScreenshotUrl(src) ? "" : match),
      ),
  );
}

function findFirstH2LineIndex(lines: string[]): number {
  let activeFence: { char: string; length: number } | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const nextFence = getCodeFenceToggle(line, activeFence);
    if (nextFence !== activeFence) {
      activeFence = nextFence;
      continue;
    }

    if (activeFence === null && /^##\s+/.test(line)) {
      return i;
    }
  }

  return -1;
}

function removeLeadingHeroNoise(markdown: string): string {
  const lines = markdown.split("\n");
  const firstH2Index = findFirstH2LineIndex(lines);

  if (firstH2Index !== -1) {
    return lines.slice(firstH2Index).join("\n").trimStart();
  }

  let content = markdown.trimStart();
  let removedAnyNoise = false;

  while (content.length > 0) {
    const h1Match = content.match(/^#\s+[^\n]+(?:\n|$)/);
    if (h1Match) {
      content = content.slice(h1Match[0].length).trimStart();
      removedAnyNoise = true;
      continue;
    }

    const badgeLineMatch = content.match(/^[^\n]*shields\.io[^\n]*(?:\n|$)/i);
    if (badgeLineMatch) {
      content = content.slice(badgeLineMatch[0].length).trimStart();
      removedAnyNoise = true;
      continue;
    }

    if (removedAnyNoise) {
      const hrMatch = content.match(/^(?:---+|\*\*\*+|___+)\s*(?:\n|$)/);
      if (hrMatch) {
        content = content.slice(hrMatch[0].length).trimStart();
        continue;
      }
    }

    break;
  }

  return content;
}

function isDeveloperOnlyHeading(rawHeadingText: string): boolean {
  const normalized = stripInlineMarkdown(rawHeadingText)
    .replace(/[^\p{L}\p{N}\s&/]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  return EXCLUDED_SECTION_PATTERNS.some((pattern) => pattern.test(normalized));
}

function removeDeveloperSections(markdown: string): string {
  const lines = markdown.split("\n");
  const keptLines: string[] = [];

  let activeFence: { char: string; length: number } | null = null;
  let skipSectionLevel: number | null = null;

  for (const line of lines) {
    const nextFence = getCodeFenceToggle(line, activeFence);
    if (nextFence !== activeFence) {
      activeFence = nextFence;
      if (skipSectionLevel === null) {
        keptLines.push(line);
      }
      continue;
    }

    if (activeFence !== null) {
      if (skipSectionLevel === null) {
        keptLines.push(line);
      }
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+?)(?:\s+#+)?$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];

      if (skipSectionLevel !== null && level <= skipSectionLevel) {
        skipSectionLevel = null;
      }

      if (skipSectionLevel === null && isDeveloperOnlyHeading(headingText)) {
        skipSectionLevel = level;
        continue;
      }
    }

    if (skipSectionLevel === null) {
      keptLines.push(line);
    }
  }

  return keptLines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function cleanReadmeNoise(rawReadme: string): string {
  const normalized = rawReadme.replace(/\r\n/g, "\n");
  const withoutHtmlAndScreenshots = cleanHtmlAndImages(normalized);
  const withoutHeroNoise = removeLeadingHeroNoise(withoutHtmlAndScreenshots);
  return removeDeveloperSections(withoutHeroNoise);
}

function resolveRelativeImageUrl(url: string, rawBaseUrl: string): string {
  const trimmed = url.trim();
  if (
    trimmed.length === 0 ||
    /^(?:https?:)?\/\//i.test(trimmed) ||
    /^data:/i.test(trimmed) ||
    trimmed.startsWith("#")
  ) {
    return url;
  }

  const cleanPath = trimmed.replace(/^\.?\//, "");
  return `${rawBaseUrl}/${cleanPath}`;
}

function fixRelativeImagePaths(markdown: string, repoName: string): string {
  const githubUsername = process.env.GITHUB_USERNAME ?? "";
  const rawBaseUrl = `https://raw.githubusercontent.com/${githubUsername}/${repoName}/HEAD`;

  return transformOutsideCodeBlocks(markdown, (prose) =>
    prose.replace(
      /!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g,
      (_match, alt: string, src: string, title: string | undefined) =>
        `![${alt}](${resolveRelativeImageUrl(src, rawBaseUrl)}${title ?? ""})`,
    ),
  );
}

function extractHeadings(markdown: string): ReadmeHeading[] {
  const headings: ReadmeHeading[] = [];
  const lines = markdown.split("\n");
  let activeFence: { char: string; length: number } | null = null;

  for (const line of lines) {
    const nextFence = getCodeFenceToggle(line, activeFence);
    if (nextFence !== activeFence) {
      activeFence = nextFence;
      continue;
    }

    if (activeFence !== null) {
      continue;
    }

    const match = line.match(/^(#{1,3})\s+(.+?)(?:\s+#+)?$/);
    if (!match) continue;

    const level = match[1].length;
    const text = stripInlineMarkdown(match[2]);
    const id = slugify(text);

    if (text && id) {
      headings.push({ id, text, level });
    }
  }

  return headings;
}

/**
 * Cleans a raw GitHub README for case-study presentation, rewrites relative
 * image URLs to raw.githubusercontent.com, and extracts h1-h3 headings.
 */
export function parseReadme(rawReadme: string, repoName: string): ParsedReadme {
  const withoutNoise = cleanReadmeNoise(rawReadme);
  const cleanedMarkdown = fixRelativeImagePaths(withoutNoise, repoName);
  const headings = extractHeadings(cleanedMarkdown);

  return {
    cleanedMarkdown,
    headings,
  };
}
