import { 
  Hero, 
  Work, 
  Services, 
  SystematizedGrowth,
  Packages,
  Contact,
  ClientLogos
} from '@/components/sections';

export default function Home() {
  return (
    <main>
      <Hero />
      <ClientLogos />
      <Work />
      <Services />
      <SystematizedGrowth />
      <Packages />
      <Contact />
    </main>
  );
}


