import { access, readdir, readFile } from "node:fs/promises";
import { dirname, extname, join, normalize, relative, resolve } from "node:path";
import process from "node:process";

const ROOT = resolve(import.meta.dirname, "..");
const ignoredDirectories = new Set([".git", "node_modules"]);
const errors = [];

const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory() && !ignoredDirectories.has(entry.name)) {
      files.push(...await walk(join(directory, entry.name)));
    } else if (entry.isFile()) {
      files.push(join(directory, entry.name));
    }
  }

  return files;
};

const relativePath = (path) => relative(ROOT, path).replaceAll("\\", "/");

const contentWithoutCode = (content) => {
  let inFence = false;

  return content.split(/\r?\n/).map((line) => {
    if (/^\s*(?:\x60{3}|~{3})/.test(line)) {
      inFence = !inFence;
      return "";
    }

    return inFence ? "" : line;
  });
};

const githubSlug = (heading) => heading
  .replace(/<[^>]+>/g, "")
  .replace(/[``*_~]/g, "")
  .toLowerCase()
  .replace(/[^\p{L}\p{N}\s-]/gu, "")
  .trim()
  .replace(/\s+/g, "-");

const headingsFor = (content) => {
  const headings = new Set();
  const counts = new Map();

  for (const line of contentWithoutCode(content)) {
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const base = githubSlug(match[2]);
    if (!base) continue;
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    headings.add(count === 0 ? base : base + "-" + count);
  }

  return headings;
};

const checkFrontmatter = async (file, content) => {
  if (!file.endsWith("/SKILL.md")) return;

  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(content);
  if (!match) {
    errors.push(relativePath(file) + ": 缺少有效 YAML frontmatter");
    return;
  }

  const fields = new Map(
    match[1]
      .split(/\r?\n/)
      .map((line) => /^([a-z-]+):\s*(.*)$/.exec(line))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.trim()]),
  );
  const name = fields.get("name");
  const description = fields.get("description");

  if (!name || !/^[a-z0-9-]+$/.test(name)) {
    errors.push(relativePath(file) + ": frontmatter 的 name 必须是非空 kebab-case");
  }
  if (!description) {
    errors.push(relativePath(file) + ": frontmatter 缺少 description");
  }

  const agentMetadata = join(dirname(file), "agents", "openai.yaml");
  if (!await exists(agentMetadata)) {
    errors.push(relativePath(file) + ": 缺少 agents/openai.yaml");
    return;
  }

  const agentYaml = await readFile(agentMetadata, "utf8");
  if (!/^interface:\s*$/m.test(agentYaml)
    || !/^  display_name:\s*".+"\s*$/m.test(agentYaml)
    || !/^  short_description:\s*".+"\s*$/m.test(agentYaml)) {
    errors.push(relativePath(agentMetadata) + ": 缺少 interface.display_name 或 interface.short_description");
  }

  const userInvoked = fields.get("disable-model-invocation") === "true";
  const hasUserPolicy = /^policy:\s*\n  allow_implicit_invocation:\s*false\s*$/m.test(agentYaml);
  if (userInvoked !== hasUserPolicy) {
    errors.push(relativePath(file) + ": 用户调用设置未与 agents/openai.yaml 的 policy 对齐");
  }
};

const checkMarkdown = async (file, content, headings) => {
  const lines = contentWithoutCode(content);
  let fenceCount = 0;
  for (const line of content.split(/\r?\n/)) {
    if (/^\s*(?:\x60{3}|~{3})/.test(line)) fenceCount += 1;
  }
  if (fenceCount % 2 !== 0) {
    errors.push(relativePath(file) + ": 代码围栏未闭合");
  }

  const linkPattern = /(?<!!)\[[^\]]*]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (/^#{1,6}[^ #]/.test(line)) {
      errors.push(relativePath(file) + ":" + (index + 1) + ": 标题 # 后缺少空格");
    }
    if (/^-(?!-)[^\s]/.test(line)
      || /^\*(?!\*)[^\s]/.test(line)
      || /^\+(?!\+)[^\s]/.test(line)
      || /^\d+[、.][^\s]/.test(line)) {
      errors.push(relativePath(file) + ":" + (index + 1) + ": 列表标记后缺少空格");
    }

    for (const match of line.matchAll(linkPattern)) {
      const target = match[1];
      if (/^(?:[a-z]+:|\/\/)/i.test(target)) continue;

      const [rawPath, rawAnchor] = target.split("#", 2);
      const linkedFile = rawPath
        ? normalize(resolve(dirname(file), decodeURIComponent(rawPath)))
        : file;

      if (!await exists(linkedFile)) {
        errors.push(relativePath(file) + ":" + (index + 1) + ": 找不到相对链接 " + target);
        continue;
      }

      if (rawAnchor && extname(linkedFile) === ".md") {
        const linkedContent = linkedFile === file
          ? content
          : await readFile(linkedFile, "utf8");
        const linkedHeadings = linkedFile === file
          ? headings
          : headingsFor(linkedContent);
        if (!linkedHeadings.has(decodeURIComponent(rawAnchor))) {
          errors.push(relativePath(file) + ":" + (index + 1) + ": 找不到锚点 #" + rawAnchor);
        }
      }
    }
  }
};

const checkUnsafeTranslation = (file, content) => {
  const forbidden = [
    "客服人员",
    "所有发行机构的规则",
    "复制步骤是强制性的",
    "[to-spec]（",
    "接口主题配置",
    "颜色：调色板",
    "<页面模板>",
  ];

  for (const text of forbidden) {
    if (content.includes(text)) {
      errors.push(relativePath(file) + ": 含有已知误译或损坏标记：" + text);
    }
  }

};

const files = await walk(ROOT);
const markdownFiles = files.filter((file) => extname(file) === ".md");

for (const file of markdownFiles) {
  const content = await readFile(file, "utf8");
  const headings = headingsFor(content);
  await checkFrontmatter(file, content);
  await checkMarkdown(file, content, headings);
  checkUnsafeTranslation(file, content);
}

if (errors.length > 0) {
  console.error("校验失败：\n" + errors.map((error) => "- " + error).join("\n"));
  process.exitCode = 1;
} else {
  console.log("校验通过：" + markdownFiles.length + " 个 Markdown 文件，所有 Skill 元数据、链接、锚点和结构均有效。");
}
