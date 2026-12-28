import { FacebookIcon } from "@/components/ui/icons";
import { site } from "@/data/site";
import { vn } from "@/lib/text";

export function FollowerBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.links.facebook}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-2.5 font-medium underline-offset-4 hover:underline ${className}`}
    >
      <FacebookIcon className="size-6 shrink-0 text-wine" />
      {vn(site.followers)}
    </a>
  );
}
