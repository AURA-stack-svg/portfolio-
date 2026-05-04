import { PROFILE } from "@/data/resume";
import { GenesisPortal } from "./sections/GenesisPortal";
import { SynapticFabric } from "./sections/SynapticFabric";
import { Toolkit } from "./sections/Toolkit";
import { LatentGallery } from "./sections/LatentGallery";
import { Contact } from "./sections/Contact";
import { FloatingAI } from "@/components/dom/FloatingAI";

const Index = () => {
  return (
    <>
      <title>{`${PROFILE.name} — ${PROFILE.title}`}</title>
      <meta
        name="description"
        content={`${PROFILE.name} — full-stack engineer & ML developer. AI web apps, mobile platforms, computer vision, and real-time dashboards. Based in ${PROFILE.location}.`}
      />
      <link rel="canonical" href="/" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: PROFILE.name,
            jobTitle: PROFILE.title,
            email: PROFILE.email,
            telephone: PROFILE.phone,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Hyderabad",
              addressRegion: "Telangana",
              addressCountry: "IN",
            },
            knowsAbout: [
              "React.js", "Node.js", "Python", "TensorFlow",
              "PyTorch", "Computer Vision", "Deep Learning",
              "WebGL", "Reinforcement Learning",
            ],
            alumniOf: "Amrita Vishwa Vidyapeetham",
          }),
        }}
      />

      {/* Main vertical scroll sequence */}
      <main className="bg-black text-white selection:bg-accent selection:text-black">
        <GenesisPortal />
        <SynapticFabric />
        <Toolkit />
        <LatentGallery />
        <Contact />
      </main>

      {/* Global AI Overlay */}
      <FloatingAI />
    </>
  );
};

export default Index;
