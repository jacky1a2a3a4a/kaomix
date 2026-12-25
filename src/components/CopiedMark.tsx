// Icons
import { MdCheck } from "react-icons/md";

type CopiedMarkProps = {
  show: boolean;
  label: string;
  idleLabel?: string;
  overlay?: boolean;
};

// 複製成功提示：顯示打勾與文字
const CopiedMark = (props: CopiedMarkProps) => {
  const mark = (
    <>
      <MdCheck aria-hidden="true" className="h-[1em] w-[1em] shrink-0" />
      {props.label}
    </>
  );

  if (props.overlay) {
    if (!props.show) {
      return null;
    }

    return (
      <span className="absolute inset-0 inline-flex items-center justify-center gap-0.5 text-[10px] leading-none text-white">
        {mark}
      </span>
    );
  }

  if (!props.show) {
    return props.idleLabel;
  }

  return (
    <span className="inline-flex items-center justify-center gap-0.5">{mark}</span>
  );
};

export default CopiedMark;
