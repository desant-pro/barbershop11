import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import MobileBar from '@/components/layout/MobileBar'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Services from '@/components/sections/Services'
import Features from '@/components/sections/Features'
import Team from '@/components/sections/Team'
import Gallery from '@/components/sections/Gallery'
import Reviews from '@/components/sections/Reviews'
import Booking from '@/components/sections/Booking'
import Contacts from '@/components/sections/Contacts'
import FAQ from '@/components/sections/FAQ'

import servicesData from '@/data/services.json'
import mastersData from '@/data/masters.json'
import reviewsData from '@/data/reviews.json'
import galleryData from '@/data/gallery.json'

import type { Service, Master, Review, GalleryItem } from '@/types'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services services={servicesData as Service[]} />
        <Features />
        <Team masters={mastersData as Master[]} />
        <Gallery items={galleryData as GalleryItem[]} />
        <Reviews reviews={reviewsData as Review[]} />
        <Booking services={servicesData as Service[]} />
        <Contacts />
        <FAQ />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
