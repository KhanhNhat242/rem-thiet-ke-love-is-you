import { MessengerIcon, PhoneIcon } from "@/components/ui/icons";
import { site } from "@/data/site";

const items = [
  { href: site.links.call, label: `Gọi ${site.phoneDisplay}`, icon: <PhoneIcon className="size-5" />, tone: "bg-wine hover:bg-wine-deep" },
  { href: site.links.zalo, label: "Nhắn Zalo", icon: <span className="text-[0.8125rem] font-semibold">Zalo</span>, tone: "bg-violet hover:bg-muted", external: true },
  { href: site.links.messenger, label: "Nhắn Messenger", icon: <MessengerIcon className="size-6" />, tone: "bg-violet hover:bg-muted", external: true },
];

export function FloatingContacts() {
  return (
    <ul aria-label="Liên hệ nhanh" className="fixed right-3 bottom-4 z-20 flex flex-col divide-y divide-white/30 rounded-lg border-2 border-white bg-violet md:right-5 md:bottom-6">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            aria-label={item.label}
            {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
            className={`group relative grid size-12 place-items-center text-white transition-colors in-[li:first-child]:rounded-t-md in-[li:last-child]:rounded-b-md ${item.tone}`}
          >
            {item.icon}
            <span
              aria-hidden
              className="pointer-events-none absolute right-full mr-2 hidden rounded-lg border bg-white px-3 py-1.5 text-sm font-medium whitespace-nowrap text-violet group-hover:block group-focus-visible:block"
            >
              {item.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
