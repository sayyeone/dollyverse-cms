import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import ServicesView from './ServicesView';

export const metadata = {
  title: 'Layanan Custom Sablon — KUB Dollyverse',
  description: 'Layanan sablon digital DTF, sublimasi, sablon manual, dan custom merchandise KUB Dollyverse Surabaya.',
};

export default function ServicesPage() {
  return (
    <>
      <Navbar darkHero activePath="/layanan" />
      <main className="flex-1">
        <ServicesView />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
