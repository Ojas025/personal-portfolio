type DesktopHeadlineProps = {
  text: string;
};

export default function DesktopHeadline({ text }: DesktopHeadlineProps) {
  return (
    <h1 className="desktop-headline font-display">
      {text}<span className="text-[var(--accent-orange)]">.</span>
    </h1>
  );
}
