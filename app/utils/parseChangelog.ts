interface ChangelogItem {
  name: string;
  description: string;
}

interface ChangelogEntry {
  id: string;
  name: string;
  version: string;
  date: string;
  description: string;
  writtenBy: string;
  newStuff: ChangelogItem[];
  upgrade: ChangelogItem[];
  bugFixes: ChangelogItem[];
}

// Read release headings, category headings, item headings and bullet lists from CHANGELOG.md.
export const parseChangelog = (markdown: string): ChangelogEntry[] => {
  const entries: ChangelogEntry[] = [];
  let entry: ChangelogEntry | undefined;
  let items: ChangelogItem[] | undefined;
  let item: ChangelogItem | undefined;

  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith("## ")) {
      const release = /^## \[([^\]]+)\] - (\d{4}-\d{2}-\d{2})(?: - (.+))?$/.exec(line);
      entry = undefined;
      items = undefined;
      item = undefined;
      if (!release) continue;
      const [, version = "", date = "", name = version] = release;
      entry = {
        id: `${version}-${date}`,
        name,
        version,
        date,
        description: "",
        writtenBy: "",
        newStuff: [],
        upgrade: [],
        bugFixes: [],
      };
      entries.push(entry);
    } else if (entry) {
      const anchor = /^<!-- change-(.+) -->$/.exec(line);
      if (anchor) {
        entry.id = anchor[1] ?? entry.id;
      } else if (line.startsWith("Written by ")) {
        entry.writtenBy = line.slice(11).replace(/\.$/, "");
      } else if (line.startsWith("### ")) {
        const category = line.slice(4);
        items =
          category === "Fixed"
            ? entry.bugFixes
            : category === "Added"
              ? entry.newStuff
              : entry.upgrade;
        item = undefined;
      } else if (items && line.startsWith("#### ")) {
        item = { name: line.slice(5), description: "" };
        items.push(item);
      } else if (items && line.startsWith("- ")) {
        if (!item) {
          item = { name: "", description: "" };
          items.push(item);
        }
        item.description += `${item.description ? "\n" : ""}${line.slice(2)}`;
      } else if (!items && line.trim()) {
        entry.description += `${entry.description ? "\n" : ""}${line}`;
      }
    }
  }

  return entries.sort((a, b) => b.date.localeCompare(a.date));
};
