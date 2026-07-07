import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { Advantages } from '../components/sections/Advantages';
import { About } from '../components/sections/About';
import { RoomsSection } from '../components/sections/RoomsSection';
import { PromoCards } from '../components/sections/PromoCards';
import { Testimonials } from '../components/sections/Testimonials';
import { Location } from '../components/sections/Location';
import { ContactForm } from '../components/sections/ContactForm';
import { Faq } from '../components/sections/Faq';
import { GoralskiDivider } from '../components/ui/Icons';
import { propertyInfo } from '../content/data';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{propertyInfo.name} | Noclegi w Suchem koło Poronina</title>
        <meta 
          name="description" 
          content="Dom Wczasowy Dziubasówka w Suchem koło Poronina oferuje 55 miejsc noclegowych w 15 pokojach, wyżywienie na miejscu, WiFi, parking i całoroczny wypoczynek blisko Tatr." 
        />
      </Helmet>

      <Hero />
      <Advantages />
      <GoralskiDivider />
      <About />
      <GoralskiDivider />
      <RoomsSection />
      <GoralskiDivider />
      <PromoCards />
      <GoralskiDivider />
      <Testimonials />
      <GoralskiDivider />
      <Location />
      <GoralskiDivider />
      <ContactForm />
      <Faq />
    </>
  );
}
