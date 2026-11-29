interface Props {
  count: number
  active: number
  onSelect?: (i: number) => void
  label?: string
}

export function Dots({ count, active, onSelect, label = 'slide' }: Props) {
  return (
    <div className="flex items-center gap-[7px]" role="tablist" aria-label={`${label} selector`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === active}
          aria-label={`Go to ${label} ${i + 1}`}
          onClick={() => onSelect?.(i)}
          className="grid h-4 place-items-center"
        >
          <span
            className={`block rounded-full transition-all duration-200 ${
              i === active ? 'size-1.5 bg-gold-bright' : 'size-[5px] bg-dot'
            }`}
          />
        </button>
      ))}
    </div>
  )
}
