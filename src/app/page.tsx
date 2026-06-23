import { ThemeProvider } from '@/providers/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { Services } from '@/components/sections/Services';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { Stats } from '@/components/sections/Stats';
import { Team } from '@/components/sections/Team';
import { ServiceAreas } from '@/components/sections/ServiceAreas';
import { BookingForm } from '@/components/sections/BookingForm';
import { EmergencyBanner } from '@/components/sections/EmergencyBanner';
import { FAQ } from '@/components/sections/FAQ';
import { Certifications } from '@/components/sections/Certifications';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Chatbot } from '@/components/chatbot/Chatbot';

import config from '../../config/site-config.json';

export default function Home() {
  const { site, hero, trustedBy, services, beforeAfter, whyChooseUs, process, pricing, testimonials, stats, team, serviceAreas, faq, certifications, blogPosts, footer, chatbot } = config;

  return (
    <ThemeProvider>
      <Navbar nav={config.nav} site={site} />
      <main>
        <Hero hero={hero} />
        <TrustedBy data={trustedBy} />
        <Services services={services} />
        <BeforeAfter items={beforeAfter} />
        <WhyChooseUs features={whyChooseUs} />
        <ProcessTimeline steps={process} />
        <Pricing plans={pricing} />
        <Testimonials items={testimonials} />
        <Stats stats={stats} />
        <Team members={team} />
        <ServiceAreas data={serviceAreas} />
        <BookingForm phone={site.phone} />
        <EmergencyBanner phone={site.phone} />
        <FAQ items={faq} />
        <Certifications items={certifications} />
        <BlogPreview posts={blogPosts} />
        <FinalCTA phone={site.phone} />
      </main>
      <Footer footer={footer} site={site} />
      <FloatingActions site={site} />
      <Chatbot config={chatbot} />
    </ThemeProvider>
  );
}
