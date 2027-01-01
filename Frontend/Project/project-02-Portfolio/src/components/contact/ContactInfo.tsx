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
    value: "muhamadramdani121.mr60@gmail.com",
    href: "mailto:muhamadramdani121.mr60@gmail.com",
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
    username: "@MuhammadRamdani121",
    href: "https://github.com/MuhammadRamdani121",
  },
  {
    icon: BriefcaseBusiness,
    label: "LinkedIn",
    username: "Muhammad Ramdani",
    href: "https://www.linkedin.com/in/muhamadramdani121/",
  },
];

export default function ContactInfo() {
  return (
    <aside className="flex flex-col gap-6">
      {/* Contact Information */}
      <div className="border-border bg-surface rounded-2xl border p-6">
        <h3 className="text-text-primary mb-5 text-lg font-semibold">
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
                  <span className="bg-surface-light text-text-primary group-hover:bg-brand group-hover:text-background flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors">
                    <Icon size={20} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="text-text-secondary block text-sm">
                      {item.label}
                    </span>

                    <span className="text-text-primary group-hover:text-brand block truncate font-medium transition-colors">
                      {item.value}
                    </span>
                  </span>

                  <ExternalLink
                    size={16}
                    className="text-text-secondary group-hover:text-brand transition-colors"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Social Links */}
      <div className="border-border bg-surface rounded-2xl border p-6">
        <h3 className="text-text-primary mb-5 text-lg font-semibold">
          Temukan Saya
        </h3>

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
                  <span className="bg-surface-light text-text-primary group-hover:bg-brand group-hover:text-background flex h-11 w-11 items-center justify-center rounded-xl transition-colors">
                    <Icon size={20} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="text-text-secondary block text-sm">
                      {social.label}
                    </span>

                    <span className="text-text-primary group-hover:text-brand block truncate font-medium transition-colors">
                      {social.username}
                    </span>
                  </span>

                  <ExternalLink
                    size={16}
                    className="text-text-secondary group-hover:text-brand transition-colors"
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
