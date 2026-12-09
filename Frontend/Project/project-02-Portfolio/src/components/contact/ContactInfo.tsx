import {
  Mail,
  MapPin,
  Code2,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "your.email@gmail.com",
    href: "mailto:your.email@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tangerang Selatan, Indonesia",
    href: "https://maps.google.com/?q=Tangerang+Selatan",
  },
];

const socialLinks = [
  {
    icon: Code2,
    label: "GitHub",
    username: "@username",
    href: "https://github.com/username",
  },
  {
    icon: BriefcaseBusiness,
    label: "LinkedIn",
    username: "Your LinkedIn",
    href: "https://linkedin.com/in/username",
  },
];

export default function ContactInfo() {
  return (
    <aside className="flex flex-col gap-6">
      <div className="border-border bg-surface rounded-2xl border p-6">
        <h3 className="text-text mb-5 text-lg font-semibold">
          Informasi Kontak
        </h3>

        <ul className="flex flex-col gap-5">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.label === "Location" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="bg-brand/10 text-brand flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                    <Icon size={20} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="text-text-muted block text-sm">
                      {item.label}
                    </span>
                    <span className="text-text group-hover:text-brand block truncate font-medium transition-colors">
                      {item.value}
                    </span>
                  </span>

                  <ExternalLink
                    size={16}
                    className="text-text-muted group-hover:text-brand"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-border bg-surface rounded-2xl border p-6">
        <h3 className="text-text mb-5 text-lg font-semibold">Temukan Saya</h3>

        <ul className="flex flex-col gap-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="bg-brand/10 text-brand flex h-11 w-11 items-center justify-center rounded-xl">
                    <Icon size={20} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="text-text-muted block text-sm">
                      {social.label}
                    </span>
                    <span className="text-text group-hover:text-brand block truncate font-medium transition-colors">
                      {social.username}
                    </span>
                  </span>

                  <ExternalLink
                    size={16}
                    className="text-text-muted group-hover:text-brand"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
