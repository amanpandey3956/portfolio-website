import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestBlogSection } from "@/components/home/LatestBlogSection";
import { TechStackSection } from "@/components/home/TechStackSection";
import { ContactSection } from "@/components/home/ContactSection";
import { SEO } from "@/components/SEO";

const Index = () => (
  <Layout>
    <SEO type="profile" />
    <HeroSection />
    <LatestBlogSection />
    <TechStackSection />
    <ContactSection />
  </Layout>
);

export default Index;
