type AdSlotProps = {
  label: string;
};

// 廣告版位預留（素顏骨架）
const AdSlot = (props: AdSlotProps) => (
  <aside className="border border-dashed border-neutral-400 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-600">
    {props.label}
  </aside>
);

export default AdSlot;
