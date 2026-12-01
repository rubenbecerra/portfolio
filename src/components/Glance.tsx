export function Glance({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-9 border-t border-line">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[120px_1fr] gap-4 border-b border-line py-2.5 sm:grid-cols-[150px_1fr]"
        >
          <dt className="font-mono text-[10.5px] text-faint">{item.label}</dt>
          <dd className="text-[13px] text-muted">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
