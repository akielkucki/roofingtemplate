import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  const { company, contact, navigation, services, footer } = siteConfig;
  const phoneDigits = contact.phone.replace(/[^0-9+]/g, "");

  return (
    <footer className="bg-primary-900 text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <h3 className="text-xl font-bold mb-4">{company.fullName}</h3>
            <p className="text-primary-200 leading-relaxed mb-6">
              {footer.tagline}
            </p>
            {footer.certifications.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {footer.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="border border-white/10 px-3 py-1 text-xs text-primary-300"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-200 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-300 mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-primary-200 hover:text-accent transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-300 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-accent mt-0.5 shrink-0" />
                <a
                  href={`tel:${phoneDigits}`}
                  className="text-primary-200 hover:text-accent transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-accent mt-0.5 shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-primary-200 hover:text-accent transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-0.5 shrink-0" />
                <span className="text-primary-200">
                  {contact.address.full}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-accent mt-0.5 shrink-0" />
                <span className="text-primary-200">{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-300">{footer.copyright}</p>
          <p className="text-sm text-primary-400">
            License #{contact.license}
          </p>
        </div>
      </Container>
    </footer>
  );
}
