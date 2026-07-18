import ReactMarkdown from 'react-markdown';

interface Props {
  content: string;
}

export default function Markdown({ content }: Props) {
  return (
    <div className="max-w-none space-y-5 text-lg leading-relaxed text-ink/80 [&_h1]:font-display [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:text-ink [&_h2]:font-display [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_blockquote]:border-l-2 [&_blockquote]:border-oxide [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-ink/60 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-green [&_a]:underline">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
