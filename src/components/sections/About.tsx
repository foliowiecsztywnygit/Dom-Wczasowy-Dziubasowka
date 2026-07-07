import { FadeIn } from '../ui/FadeIn';
import { Button } from '../ui/Button';
import { RotatingRozeta } from '../ui/Icons';
import { AppImage } from '../ui/AppImage';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <RotatingRozeta className="w-[800px] h-[800px] -right-[400px] top-1/2 -translate-y-1/2" />
      
      <div className="container relative z-10">
        <div className="bg-background-card rounded-lg shadow-card overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <FadeIn>
              <h3 className="text-3xl md:text-5xl font-heading text-foreground-heading mb-6 leading-tight">
                WYPOCZYNEK W DZIUBASÓWCE
              </h3>
              <div className="prose prose-lg text-foreground-body font-body leading-relaxed max-w-none mb-10">
                <p className="mb-4">
                  Ośrodek wypoczynkowy „Dziubasówka” w Suchem zaprasza na odpoczynek w jednym z najpiękniejszych zakątków Polski. Dom został oddany do użytku w maju 2007 roku i od tamtej pory gości wielu turystów z kraju i z zagranicy.
                </p>
                <p className="mb-4">
                  Na miejscu czekają pokoje z własnymi łazienkami i TV, dostęp do WiFi, parking, restauracja z wyżywieniem, ogród, plac zabaw, sala z kominkiem oraz przestrzeń dla grup i rodzin.
                </p>
                <p className="mb-4">
                  Okolica sprzyja aktywnemu wypoczynkowi przez cały rok: narciarstwu, snowboardowi, narciarstwu biegowemu, trekkingowi, nordic walking, wycieczkom pieszym i rowerowym, a także wypoczynkowi w siodle.
                </p>
                <p>
                  To dobre miejsce na pobyt rodzinny, wyjazd grupowy, zieloną szkołę albo spokojny weekend blisko Tatr i atrakcji Podhala.
                </p>
              </div>
              <Link to="/kontakt">
                <Button variant="primary" size="lg">Skontaktuj się z nami</Button>
              </Link>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 min-h-[400px] relative">
            <AppImage 
              src="/dziubasowka/Atrakcje/2059d7a81e3d5da184ce282d8d5903b2.jpg" 
              alt="Jadalnia i wyżywienie w Domu Wczasowym Dziubasówka" 
              fallbackSrc="/images/placeholders/portrait.svg"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
