import { Navbar, Hero, MoonMission, Steps, MissionCards, TeamRegistration, Footer } from './components/LandingPage';

export default function App() {
  return (
    <div className="selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MoonMission />
        <Steps />
        <MissionCards />
        <TeamRegistration />
      </main>
      <Footer />
    </div>
  );
}
