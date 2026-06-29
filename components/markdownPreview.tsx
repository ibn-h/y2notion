import ReactMarkdown from "react-markdown";

function MarkdownPreview({ content }: { content: string }) {
  return (
    <article
      className="prose prose-neutral max-w-none
  prose-headings:font-medium
  prose-headings:tracking-tight
  prose-p:leading-7
  prose-li:leading-7
  prose-h1:text-3xl
  prose-h2:text-xl
  prose-h3:text-lg"
    >
      <ReactMarkdown>{content}</ReactMarkdown>
    </article>
  );
}

export default MarkdownPreview;
