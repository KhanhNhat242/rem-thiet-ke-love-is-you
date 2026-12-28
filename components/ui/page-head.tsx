import { vn } from "@/lib/text";

export function PageHead({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="bg-cream pt-10 pb-8 lg:pt-14 lg:pb-10">
      <div className="wrap">
        <h1 className="title lg:text-[4rem]">{vn(title)}</h1>
        <p className="mt-3 max-w-[36rem] text-muted lg:text-lg">{vn(lead)}</p>
      </div>
    </header>
  );
}
