import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import PricingGlyphPlans from "@/components/sections/pricing/PricingGlyphPlans";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Living Water Plumbing LLC"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Dependable Plumbing Solutions in Bowling Green, KY"
          description="Living Water Plumbing delivers exceptional craftsmanship and unwavering integrity for your home and business."
          primaryButton={{
            text: "Request an Estimate",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/modern-kitchen-island-with-faucet-reflection-minimalist-interior-with-dark-curtains_169016-72382.jpg"
          imageAlt="modern kitchen faucet on counter"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Professional Plumbing Solutions"
          linkText="Get Estimate"
          items={[
            {
              title: "New Construction",
              description: "Rough-ins, custom showers, and final trim-out for new builds.",
              facts: [
                "Complete underground groundwork",
                "Custom bathroom & shower plumbing",
                "Code-compliant inspections"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721573.jpg",
              imageAlt: "Plumbing professional doing his job",
              href: "#contact"
            },
            {
              title: "Water Heaters",
              description: "Tankless and tank water heater replacement and maintenance.",
              facts: [
                "Energy-efficient tankless units",
                "Standard tank replacements",
                "Prompt diagnostic repairs"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/electrical-technician-looking-focused-while-working-switchboard-with-fuses_169016-23720.jpg",
              imageAlt: "Electrical technician looking focused while working in a switchboard with fuses",
              href: "#contact"
            },
            {
              title: "Commercial Plumbing",
              description: "Dependable plumbing for commercial and industrial facilities.",
              facts: [
                "High-capacity piping systems",
                "Scheduled maintenance plans",
                "Commercial gas & water lines"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/cheese-industry-interior-production-hard-cheese-background_645730-198.jpg",
              imageAlt: "Cheese industry interior and production of hard cheese background",
              href: "#contact"
            },
            {
              title: "Gas Line Services",
              description: "Natural gas, propane, and main sewer line installation.",
              facts: [
                "Natural gas & propane lines",
                "Sewer line main replacements",
                "Underground utility piping"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/man-looks-faucet-pipes-valve-pressure-meter_169016-14812.jpg",
              imageAlt: "The man looks at the faucet, pipes, valve, pressure meter.",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Work Portfolio"
          hoverLabel="View Project"
          button={{
            text: "Request a Bid",
            href: "#contact"
          }}
          items={[
            {
              title: "Underground Groundwork",
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-duty-construction-machines-carrying-placing-gas-pipe-into-ground_342744-367.jpg",
              imageAlt: "Heavy duty construction machines carrying and placing gas pipe into the ground",
              href: "#contact"
            },
            {
              title: "Subdivision Rough-ins",
              imageSrc: "https://img.b2bpic.net/free-photo/burst-copper-pipes-from-cold-closeup_169016-3994.jpg",
              imageAlt: "burst copper pipes from the cold, closeup",
              href: "#contact"
            },
            {
              title: "Custom Shower Plumbing",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-bathroom-with-small-space-contemporary-decor_23-2150836587.jpg",
              imageAlt: "Modern bathroom with small space and contemporary decor",
              href: "#contact"
            },
            {
              title: "Commercial Trim-out",
              imageSrc: "https://img.b2bpic.net/free-photo/spring-spout-sink-design-bright-marble-wall_169016-69126.jpg",
              imageAlt: "Spring spout sink design bright marble wall",
              href: "#contact"
            },
            {
              title: "Natural Gas Lines",
              imageSrc: "https://img.b2bpic.net/free-photo/plumbing-production-plumber-valve-pvc-pipe_1376-35.jpg",
              imageAlt: "yellow pipes with blue valves",
              href: "#contact"
            },
            {
              title: "Tankless Water Heaters",
              imageSrc: "https://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702209.jpg",
              imageAlt: "Contrasting outdoor textures",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlyphPlans" data-webild-section-id="PricingGlyphPlans-1" data-section="pricing">
        <PricingGlyphPlans
          label="Estimates"
          title="Transparent Plumbing Solutions"
          description="Dependable service for homeowners, remodelers, and commercial builders in Bowling Green."
          items={[
            {
              title: "Residential Service",
              price: "Free Estimate",
              description: "For plumbing repairs, fixture updates, and water heater swaps.",
              features: [
                "Licensed Master Plumber",
                "Transparent upfront pricing",
                "Code-compliant work"
              ],
              button: {
                text: "Request Estimate",
                href: "#contact"
              }
            },
            {
              title: "Remodels & Showers",
              price: "Custom Quote",
              description: "Comprehensive plumbing for kitchen and custom bathroom remodels.",
              features: [
                "Custom shower piping",
                "Tankless water heaters",
                "Quality trim-out work"
              ],
              button: {
                text: "Get a Quote",
                href: "#contact"
              }
            },
            {
              title: "Commercial Bids",
              price: "Request Bid",
              description: "Reliable subcontracting for single homes or multi-unit developments.",
              features: [
                "Groundwork & rough-ins",
                "Permits and inspections",
                "Dependable scheduling"
              ],
              button: {
                text: "Request a Bid",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-1" data-section="cta">
        <CtaPlusBand
          label="Completed Jobs"
          title="Ready for Quality Plumbing Services?"
          primaryButton={{
            text: "Request an Estimate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Our Services",
            href: "#services"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Request an Estimate"
          submitText="Submit Request"
          successText="Thank you. We will contact you shortly."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-exposed-plumbing-pipes-kitchen_23-2150990677.jpg",
              imageAlt: "View of exposed plumbing pipes in the kitchen"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/steel-pipelines-cables-factory-interior-as-industrial-zone-background-concept_645730-802.jpg",
              imageAlt: "industrial steel pipes and cables"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/plumbing-repair-service_181624-27146.jpg",
              imageAlt: "Plumbing repair service"
            }
          ]}
          sendingText="Sending..."
          errorText="Unable to send. Please try again."
          labels={{
            name: "Full Name",
            company: "Company or Builder Name",
            email: "Email Address",
            message: "Project Details or Service Needed"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="FAQ"
          title="Need More Information?"
          description="Here are common answers for our residential and commercial plumbing clients."
          button={{
            text: "Contact Us",
            href: "#contact"
          }}
          items={[
            {
              title: "Are you licensed and insured?",
              description: "Yes, Spencer Vincent is a Kentucky Master Plumber (#M8450) and we are fully licensed and insured."
            },
            {
              title: "What is your service area?",
              description: "We serve Bowling Green, KY and the surrounding areas."
            },
            {
              title: "How can I request a bid for construction?",
              description: "Email us at hello@example.com with your project details and a private link to your blueprints."
            },
            {
              title: "What are your business hours?",
              description: "Monday through Friday: 7 AM – 6 PM. Saturdays by appointment. Sundays closed."
            },
            {
              title: "Do you offer emergency services?",
              description: "Yes, after-hours emergency services are available upon request, subject to availability."
            }
          ]}
        />
      </div>
    </>
  );
}
