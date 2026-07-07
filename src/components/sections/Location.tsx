import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/FadeIn';
import { propertyInfo } from '../../content/data';

export function Location() {
  return (
    <Section background="default" id="lokalizacja" className="py-24">
      <div className="container">
        <Card className="flex flex-col lg:flex-row overflow-hidden shadow-card">
          <div className="lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-heading text-foreground-heading mb-6">
                Lokalizacja
              </h2>
              <div className="prose prose-lg text-foreground-body font-body leading-relaxed max-w-none">
                <p className="mb-6">
                  Dom Wczasowy Dziubasówka znajduje się w miejscowości Suche, pod adresem {propertyInfo.fullAddress}.
                  To spokojna lokalizacja dla osób, które chcą odpocząć blisko Tatr i atrakcji Podhala.
                </p>
                <p>
                  W okolicy można korzystać z tras pieszych i rowerowych, stoków narciarskich, tras biegowych,
                  wypoczynku w siodle oraz zimowych i letnich aktywności dla rodzin i grup.
                </p>
              </div>
            </FadeIn>
          </div>
          <div className="lg:w-1/2 min-h-[400px] lg:min-h-full relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3496.5920559318647!2d19.995893499999998!3d49.340866500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4715f21f30a8b7af%3A0x81782f3ebbdfe4f3!2sDziubas%C3%B3wka!5e1!3m2!1spl!2spl!4v1783445697942!5m2!1spl!2spl"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Mapa: Dom Wczasowy Dziubasówka"
            />
          </div>
        </Card>
      </div>
    </Section>
  );
}
