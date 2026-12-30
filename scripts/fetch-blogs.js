const fs = require("fs");
const path = require("path");
const Parser = require("rss-parser");

const parser = new Parser();

const mediumUsername = "chulankalakmanathabrew";

const rssUrl = `https://medium.com/feed/@${mediumUsername}`;

const outputPath = path.join(
  __dirname,
  "../src/data/blogs.json"
);

function ensureDirExists(filePath) {
  const dir = path.dirname(filePath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function cleanHtml(html = "") {
  return html
    .replace(/<img[^>]*>/gi, "")
    .replace(/<figure[\s\S]*?<\/figure>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeUrl(url = "") {
  if (!url || typeof url !== "string") return "";
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : "";
  } catch {
    return "";
  }
}

function extractThumbnail(content = "") {
  const match = content.match(
    /<img[^>]+src=["']([^"']+)["']/i
  );

  return match ? sanitizeUrl(match[1]) : "";
}

function getPostKey(post) {
  if (post.guid) return post.guid.trim();
  if (post.link) return post.link.split("?")[0].trim();
  return (post.title || "").trim();
}

function loadExistingBlogs(filePath) {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Warning: Could not parse existing blogs.json, starting fresh.", error.message);
    return [];
  }
}

async function fetchBlogs() {
  try {
    console.log("Fetching latest Medium blogs...");

    const feed = await parser.parseURL(rssUrl);

    const fetchedBlogs = feed.items.map((item) => ({
      title: (item.title || "").trim(),
      link: sanitizeUrl(item.link || ""),
      pubDate: item.pubDate || "",
      author: item.creator || mediumUsername,
      guid: item.guid || sanitizeUrl(item.link || ""),
      thumbnail: extractThumbnail(item['content:encoded'] || ""),
      categories: item.categories || [],
      description: cleanHtml(
        item['content:encodedSnippet'] || item['content:encoded'] || ""
      ),
    }));

    const existingBlogs = loadExistingBlogs(outputPath);

    // Merge existing and fetched blogs by unique key so older posts
    // that fall off Medium's 10-item RSS limit are preserved.
    const blogMap = new Map();

    for (const post of existingBlogs) {
      const key = getPostKey(post);
      if (key) {
        blogMap.set(key, post);
      }
    }

    for (const post of fetchedBlogs) {
      const key = getPostKey(post);
      if (key) {
        const prev = blogMap.get(key);
        blogMap.set(key, {
          ...prev,
          ...post,
          thumbnail: post.thumbnail || (prev && prev.thumbnail) || "",
        });
      }
    }

    const mergedBlogs = Array.from(blogMap.values()).sort(
      (a, b) => new Date(b.pubDate) - new Date(a.pubDate)
    );

    ensureDirExists(outputPath);

    const newContent = JSON.stringify(mergedBlogs, null, 2);

    let oldContent = "";

    if (fs.existsSync(outputPath)) {
      oldContent = fs.readFileSync(outputPath, "utf8");
    }

    if (oldContent === newContent) {
      console.log(`No changes detected. Total posts: ${mergedBlogs.length}`);
      return;
    }

    fs.writeFileSync(outputPath, newContent);

    console.log(
      `Updated blogs.json with ${mergedBlogs.length} total posts (${fetchedBlogs.length} from RSS feed)`
    );
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

fetchBlogs();
