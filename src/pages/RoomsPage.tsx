import { Helmet } from 'react-helmet-async';
import { Rooms } from '../components/sections/Rooms';
import { propertyInfo } from '../content/data';

export default function RoomsPage() {
  return (
    <div className="pt-24">
      <Helmet>
        <title>Pokoje | {propertyInfo.name}</title>
        <meta name="description" content="Poznaj pokoje 2-, 3-, 4- i 5-osobowe w Domu Wczasowym Dziubasówka w Suchem. Własne łazienki, TV, wyżywienie i całoroczny wypoczynek blisko Tatr." />
      </Helmet>
      <Rooms />
    </div>
  );
}
