import type { ReactNode } from 'react';
import { business, mapAddress } from '../content/business';
import { GoogleMap } from './google-map';
import { EastBeachVignette } from './pool-art';

/** Short town/region shown in the footer, or "" when no physical address is configured. */
export const footerLocality: string = "Seattle, WA";

/** Location artwork for the demo site, or a Google Map when a custom address is configured. */
export const schoolLocationVisual: ReactNode = (
  <EastBeachVignette />
);

export function SchoolLocationMap() {
  return mapAddress ? (
    <GoogleMap
      address={mapAddress}
      title={`Map showing ${business.name}`}
      className="overflow-hidden rounded-xl border-[2.5px] border-ink bg-deck"
    />
  ) : null;
}
