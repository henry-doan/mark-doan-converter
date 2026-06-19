export const SAMPLE = `# Mark Doan Converter

A live, **GitHub-flavored** markdown editor and previewer. Type on the left, see it *rendered* on the right.

## Features

- Headings, **bold**, *italic*, ~~strikethrough~~, and \`inline code\`
- Lists, including nested ones:
  1. First
  2. Second
     - a nested bullet
     - another one
- [x] Task lists
- [ ] Unchecked item
- [Links](https://example.com) and autolinks: https://github.com

> Blockquotes are great for callouts.
> They can span multiple lines.

## Code

\`\`\`python
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b
\`\`\`

\`\`\`sql
SELECT status, COUNT(*) AS cnt
FROM orders
WHERE total >= 100
GROUP BY status;
\`\`\`

## Tables

| ORM          | Language   | Style              |
|--------------|------------|--------------------|
| Django       | Python     | \`Model.objects\`    |
| ActiveRecord | Ruby       | \`Model.where\`      |
| Prisma       | TypeScript | \`prisma.model\`     |

---

That's it — edit this text to see it update live.`;
