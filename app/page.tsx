import { SiteHeader } from "@/components/sections/site-header";
import { ScrollTourGuide } from "@/components/ui/scroll-tour-guide";
import { AnimatedText } from "@/components/ui/animated-underline-text-one";
import ScrollMorphHero from "@/components/ui/scroll-morph-hero";
import { GrowthHeroSection } from "@/components/ui/growth-hero-section";
import { FeatureShowcase } from "@/components/ui/feature-carousel";
import { AboutShowcase } from "@/components/ui/hero-fashion";
import { CTAHeroSection } from "@/components/ui/hero-section-4";

const growthImages = [
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80",
] as const;

const serviceImages = [
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80",
    alt: "Web development — code on screen",
  },
  {
    src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80",
    alt: "Agentic AI and automation",
  },
  {
    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80",
    alt: "Cloud infrastructure",
  },
  {
    src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=80",
    alt: "Mobile app development",
  },
  {
    src: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&q=80",
    alt: "Security and compliance",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <ScrollTourGuide />
      <main className="flex-1">
        <section
          className="w-full border-b border-border/60 bg-[#FAFAFA] py-6 md:py-8"
          aria-label="Brand"
        >
          <AnimatedText
            text="GetInTouch"
            className="w-full"
            textClassName="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl"
            underlineClassName="text-emerald-600"
            underlineDuration={1.4}
          />
        </section>
        <ScrollMorphHero />

        <div id="growth">
          <GrowthHeroSection
            brandName="GetInTouch"
            title={
              <>
                Accelerating digital innovation
                <br />
                for modern businesses
              </>
            }
            description1="We design and ship intelligent products: agentic workflows, modern web platforms, and integrations that compound value. Our engineers pair product sense with rigorous delivery so you move from idea to production without guesswork."
            description2="Whether you are scaling infra, hardening security posture, or launching net-new apps, we bring a single team that speaks cloud, compliance, and UX. Long-term partnerships, clear communication, and measurable outcomes."
            images={[...growthImages]}
            cta={{ text: "Start your project", href: "#contact" }}
          />
        </div>

        <div id="services">
          <FeatureShowcase
            title={
              <>
                Our{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                  core services
                </span>
              </>
            }
            subtitle="Cutting-edge solutions across web, AI agents, mobile, cloud, and security — aligned to how your business actually operates."
            images={serviceImages}
          />
        </div>

        <div id="about">
          <AboutShowcase
            description={
              <>
                We are a technology services company with a deliberately wide
                scope: shipping software, running cloud, and keeping it secure.
                Our vision is simple — help organizations adopt AI and platform
                patterns without sacrificing reliability or compliance.
                <span className="mt-3 block text-gray-600">
                  Engineering excellence means predictable releases, observable
                  systems, and documentation your team can own. That is how we
                  work.
                </span>
              </>
            }
          />
        </div>

        <div id="contact">
          <CTAHeroSection
            title="Let's build something powerful together"
            subtitle="Partner with us to turn ideas into scalable, secure digital products — from first prototype to production traffic."
            primaryButtonText="Get started"
            primaryButtonHref="mailto:hello@getintouch.example"
            secondaryButtonText="Contact us"
            secondaryButtonHref="mailto:hello@getintouch.example"
            imageUrl="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
          />
        </div>
      </main>

      <footer className="border-t border-border bg-white py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} GetInTouch. All rights reserved.</p>
      </footer>
    </>
  );
}
