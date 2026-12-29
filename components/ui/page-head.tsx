import { vn } from "@/lib/text";

type Props = {
  title: string;
  lead: string;
  /** Căn giữa trên điện thoại và máy tính bảng (dưới 1024px), máy tính vẫn căn trái. */
  centerBelowLg?: boolean;
};

export function PageHead({ title, lead, centerBelowLg = false }: Props) {
  const center = centerBelowLg ? "text-center lg:text-left" : "";
  return (
    <header className="bg-cream pt-10 pb-8 lg:pt-14 lg:pb-10">
      <div className={`wrap ${center}`}>
        <h1 className="title lg:text-[4rem]">{vn(title)}</h1>
        <p className={`mt-3 max-w-[36rem] text-muted lg:text-lg ${centerBelowLg ? "mx-auto lg:mx-0" : ""}`}>{vn(lead)}</p>
      </div>
    </header>
  );
}
