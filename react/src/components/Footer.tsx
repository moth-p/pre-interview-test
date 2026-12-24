type Props = { text: string; linkLabel: string; href: string };

export default function Footer({ text, linkLabel, href }: Props) {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 lg:flex-row lg:items-center lg:justify-between">
      <p className="mx-auto max-w-60 wrap-break-word text-left text-xs lg:mx-0 lg:max-w-none lg:flex-1">{text}</p>
      <a href={href} className="self-center rounded-sm border border-gray-400 px-4 py-2 text-xs no-underline lg:self-auto lg:rounded-none lg:border-0 lg:p-0 lg:underline">
        {linkLabel}
      </a>
    </footer>
  );
}
