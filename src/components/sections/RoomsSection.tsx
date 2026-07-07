import { FadeIn } from '../ui/FadeIn';
import { Button } from '../ui/Button';
import { RotatingRozeta } from '../ui/Icons';
import { AppImage } from '../ui/AppImage';
import { Link } from 'react-router-dom';

export function RoomsSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <RotatingRozeta className="w-[600px] h-[600px] -left-[300px] top-1/2 -translate-y-1/2" />
      
      <div className="container relative z-10">
        <div className="bg-background-card rounded-lg shadow-card overflow-hidden flex flex-col lg:flex-row-reverse">
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <FadeIn>
              <h3 className="text-3xl md:text-5xl font-heading text-foreground-heading mb-6 leading-tight">
                POKOJE DLA PAR,
                <br />
                RODZIN I GRUP
              </h3>
              <div className="prose prose-lg text-foreground-body font-body leading-relaxed max-w-none mb-10">
                <p>
                  W ofercie znajdują się pokoje 2-, 3-, 4- i 5-osobowe z własnymi łazienkami i TV.
                  Możesz wybrać pobyt ze śniadaniem i obiadokolacją albo wariant z pełnym wyżywieniem.
                  Ceny zaczynają się od 38 zł za osobę.
                </p>
                <p className="mb-0">
                  Aktualnie dostępnych jest także 5 pokoi 4-osobowych na Sylwestra - rezerwacje potwierdzamy telefonicznie.
                </p>
              </div>
              <Link to="/pokoje">
                <Button variant="primary" size="lg">Sprawdź ofertę pokoi</Button>
              </Link>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 min-h-[400px] relative">
            <AppImage 
              src="/dziubasowka/Krajobrazy/440853db2df8958af6e40191460a321a.jpg" 
              alt="Wieczorny widok na Tatry z okolicy Dziubasówki" 
              fallbackSrc="/images/placeholders/square.svg"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
