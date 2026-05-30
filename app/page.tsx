import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import UploadSection from "./components/UploadSection"
import FeaturesSection from "./components/FeaturesSection"
import CallToAction from "./components/CallToAction"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col animated-gradient">
      <Header />
      <HeroSection />
      <UploadSection />
      <FeaturesSection />
      <CallToAction />
      <Footer />
    </main>
  )
}

