type TextBlockProps = {
  paragraphs: string[];
};

export function TextBlock({ paragraphs }: TextBlockProps) {
  return (
    <div className="space-y-5 text-base leading-8 text-slateText sm:text-lg">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
