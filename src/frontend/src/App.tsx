import { Layout } from "@/components/Layout";
import { ContactoSection } from "@/pages/ContactoSection";
import { JuegoSection } from "@/pages/JuegoSection";
import { PortadaSection } from "@/pages/PortadaSection";
import { VideosSection } from "@/pages/VideosSection";

export default function App() {
  return (
    <Layout>
      <PortadaSection />
      <VideosSection />
      <JuegoSection />
      <ContactoSection />
    </Layout>
  );
}
