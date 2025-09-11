interface Props {
  title: string;
  children?: React.ReactNode;
}

export function SectionTitle({ title, children }: Props) {
  return (
    <div className="flex items-center justify-between gap-8">
      <h1 className="min-w-max">{title}</h1>
      {children}
    </div>
  )
}
