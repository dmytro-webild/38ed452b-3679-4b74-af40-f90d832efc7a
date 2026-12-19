import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Living Water Plumbing | Licensed & Insured"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Builders & Contractors",
              href: "#gallery"
            },
            {
              name: "Estimates",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Request an Estimate",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ready to discuss your next project? Whether you're a homeowner needing repairs or a builder seeking a reliable plumbing partner, we are ready to serve you with integrity and craftsmanship."
          primaryButton={{
            text: "Request an Estimate",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Our Mission",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Builders & Contractors",
                  href: "#gallery"
                },
                {
                  text: "Service Pricing",
                  href: "#pricing"
                },
                {
                  text: "Recent Work",
                  href: "#cta"
                },
                {
                  text: "Request Bid",
                  href: "#contact"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Contact Us",
              links: [
                {
                  text: "Call (270) 597-7448",
                  href: "#contact"
                },
                {
                  text: "Email Estimates",
                  href: "#contact"
                },
                {
                  text: "Bowling Green, KY",
                  href: "#contact"
                }
              ]
            }
          ]}
          wordmark="LIVING WATER"
          city="Bowling Green, KY"
          timeZone="America/Chicago"
          copyright="© 2026 Living Water Plumbing LLC. All rights reserved."
        />
      </footer>
    </div>
  );
}
