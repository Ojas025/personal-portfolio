type DesktopIntroProps = {
  text: string;
};

export default function DesktopIntro({ text }: DesktopIntroProps) {
  return <p className="desktop-intro font-sans">{text}</p>;
}
