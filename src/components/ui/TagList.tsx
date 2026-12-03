interface TagListProps {
  items: readonly string[];
}
export function TagList({ items }: TagListProps) {
  return (
    <div className="flex flex-wrap gap-1.75 max-[761px]:gap-1.25">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-sm border border-[#343e2d] px-2 py-1.25 text-[10px] leading-[1.4] text-[#b6c3ab] max-[761px]:px-1.5 max-[761px]:text-[9px]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
