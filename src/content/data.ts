// Dane strony - informacje podstawowe, pokoje, opinie, atrakcje i FAQ

export const propertyInfo = {
  name: 'Dom Wczasowy Dziubasówka',
  shortName: 'Dziubasówka',
  addressLine: 'Suche 30 C',
  cityLine: '34-520 Poronin',
  fullAddress: 'Suche 30 C, 34-520 Poronin',
  phoneDisplay: '505 798 365',
  phoneHref: '+48505798365',
  beds: '55 miejsc noclegowych',
  roomsCount: '15 pokoi',
  openLabel: 'czynny przez cały rok',
  ratingLabel: '4,6/5',
  reviewsLabel: '179 opinii w Google',
};

export const advantages = [
  {
    id: 'capacity',
    title: '55 miejsc noclegowych',
    description: '15 pokoi z własnymi łazienkami i TV dla rodzin, grup i turystów indywidualnych.',
    icon: 'BedDouble',
  },
  {
    id: 'year-round',
    title: 'Czynne cały rok',
    description: 'Dziubasówka zaprasza o każdej porze roku, także na zimowe i świąteczne pobyty.',
    icon: 'CalendarDays',
  },
  {
    id: 'meals',
    title: 'Wyżywienie na miejscu',
    description: 'Śniadania, obiady, kolacje i obiadokolacje serwowane bez potrzeby wyjazdu z obiektu.',
    icon: 'UtensilsCrossed',
  },
  {
    id: 'amenities',
    title: 'Udogodnienia dla gości',
    description: 'WiFi, parking, ogród, plac zabaw, grill, sala z kominkiem i sala konferencyjna.',
    icon: 'Sparkles',
  },
];

export const rooms = [
  {
    id: 'pokoj-2-osobowy',
    name: 'Pokój 2-osobowy',
    description: 'Pokój z własną łazienką i TV, wygodny dla par lub dwóch osób ceniących spokojny wypoczynek.',
    capacity: '2 osoby',
    amenities: ['Własna łazienka', 'TV', 'WiFi', 'Dostęp do kuchni', 'Dostęp do lodówki'],
    board: 'Śniadanie z obiadokolacją lub pełne wyżywienie',
    price: '38-45 zł za osobę',
    image: '/dziubasowka/front_obiektu.png',
  },
  {
    id: 'pokoj-3-osobowy',
    name: 'Pokój 3-osobowy',
    description: 'Praktyczny pokój z własną łazienką i TV, idealny dla małych rodzin oraz grup znajomych.',
    capacity: '3 osoby',
    amenities: ['Własna łazienka', 'TV', 'WiFi', 'Dostęp do kuchni', 'Dostęp do lodówki'],
    board: 'Śniadanie z obiadokolacją lub pełne wyżywienie',
    price: '38-45 zł za osobę',
    image: '/dziubasowka/front_obiektu.png',
  },
  {
    id: 'pokoj-4-osobowy',
    name: 'Pokój 4-osobowy',
    description: 'Komfortowy pokój dla rodzin i grup, z własną łazienką, TV oraz możliwością rezerwacji z wyżywieniem.',
    capacity: '4 osoby',
    amenities: ['Własna łazienka', 'TV', 'WiFi', 'Dostęp do kuchni', 'Pełne wyżywienie'],
    board: 'Śniadanie z obiadokolacją lub śniadanie, obiad i kolacja',
    price: '38-45 zł za osobę',
    note: 'Na Sylwestra dostępnych jest 5 pokoi 4-osobowych - prosimy o kontakt telefoniczny.',
    image: '/dziubasowka/front_obiektu.png',
  },
  {
    id: 'pokoj-5-osobowy',
    name: 'Pokój 5-osobowy',
    description: 'Duży pokój dla większych rodzin i zorganizowanych grup, dostępny również w pakietach z pełnym wyżywieniem.',
    capacity: '5 osób',
    amenities: ['Własna łazienka', 'TV', 'WiFi', 'Dostęp do kuchni', 'Pełne wyżywienie'],
    board: 'Śniadanie z obiadokolacją lub śniadanie, obiad i kolacja',
    price: '38-45 zł za osobę',
    note: 'W obiekcie dostępnych jest 5 pokoi 5-osobowych.',
    image: '/dziubasowka/front_obiektu.png',
  },
];

export const opinions = [
  {
    id: 1,
    author: 'Allie Niziol',
    quote: 'Przepiękne widoki, pokoje są spoko, pyszne jedzenie i dobre ceny. Polecam.',
    rating: 5,
  },
  {
    id: 2,
    author: 'Magdalena Ząbkowska',
    quote: 'Piękna okolica, dobra lokalizacja, pyszne śniadania i wyborne obiadokolacje. Obsługa miła i pomocna.',
    rating: 5,
  },
  {
    id: 3,
    author: 'Magdalena W',
    quote: 'Wspaniałe miejsce, super właściciele, a domowe obiady smakują naprawdę wyjątkowo.',
    rating: 5,
  },
];

export const attractions = [
  {
    id: 'wyzywienie',
    title: 'Wyżywienie na miejscu',
    description: 'Przestronna jadalnia i domowe posiłki ułatwiają wygodny pobyt rodzinom, grupom i gościom indywidualnym.',
    link: '/blog',
    image: '/dziubasowka/Atrakcje/2059d7a81e3d5da184ce282d8d5903b2.jpg',
  },
  {
    id: 'rekreacja',
    title: 'Sala gier i rekreacja',
    description: 'Na miejscu goście mogą spędzać czas aktywnie przy tenisie stołowym, piłkarzykach i wspólnej integracji.',
    link: '/blog',
    image: '/dziubasowka/Atrakcje/b8da0a8c89d7d1704a13f1891e13d68e.jpg',
  },
  {
    id: 'wieczory',
    title: 'Wspólny wypoczynek',
    description: 'Części wspólne i przytulne wnętrza sprzyjają spokojnym wieczorom po dniu spędzonym na Podhalu.',
    link: '/blog',
    image: '/dziubasowka/Atrakcje/999159c11d0335d8b67259454edb806b.jpg',
  },
];

export const faqData = [
  {
    question: 'Gdzie znajduje się Dom Wczasowy Dziubasówka?',
    answer: 'Obiekt mieści się pod adresem Suche 30 C, 34-520 Poronin. To wygodna baza wypadowa na Podhale i w Tatry.',
  },
  {
    question: 'Ile miejsc noclegowych oferuje obiekt?',
    answer: 'Dziubasówka dysponuje 55 miejscami noclegowymi w 15 pokojach.',
  },
  {
    question: 'Czy obiekt działa przez cały rok?',
    answer: 'Tak, Dom Wczasowy Dziubasówka jest czynny przez cały rok.',
  },
  {
    question: 'Jakie udogodnienia są dostępne na miejscu?',
    answer: 'Goście mają do dyspozycji WiFi, parking, restaurację z wyżywieniem, kuchnię, lodówkę, grill lub miejsce na ognisko, ogród, plac zabaw, salę konferencyjną oraz salę z kominkiem.',
  },
  {
    question: 'Jak wygląda wyżywienie?',
    answer: 'Dostępne są warianty ze śniadaniem i obiadokolacją albo ze śniadaniem, obiadem i kolacją. Obiekt oferuje również pełne wyżywienie.',
  },
  {
    question: 'Czy można przyjechać ze zwierzęciem?',
    answer: 'Tak, obiekt akceptuje zwierzęta domowe.',
  },
  {
    question: 'Jak sprawdzić ceny i dostępność?',
    answer: 'Najlepiej skontaktować się telefonicznie pod numerem 505 798 365. W ten sposób najszybciej potwierdzisz termin i aktualne ceny.',
  },
  {
    question: 'Czy są wolne pokoje na Sylwestra?',
    answer: 'Tak, według podanych informacji dostępnych jest 5 pokoi 4-osobowych na Sylwestra. Prosimy o kontakt telefoniczny.',
  },
];
