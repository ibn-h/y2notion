import ReactMarkdown from "react-markdown";
import fs from "fs";
import path from "path";

export default function TermsPage() {
  const content = fs.readFileSync(
    path.join(process.cwd(), "content/privacy.md"),
    "utf-8",
  );

  return (
    <article className="prose prose-neutral max-w-2xl mx-auto py-16 px-6">
      <ReactMarkdown>{content}</ReactMarkdown>
    </article>
  );
}
