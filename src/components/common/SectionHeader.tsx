import { H2, Paragraph } from "@/components/ui/Typography";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </span>
      )}

      <H2 className="mt-3">{title}</H2>

      {description && <Paragraph className="mt-6">{description}</Paragraph>}
    </div>
  );
}
