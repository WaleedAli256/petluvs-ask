import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getService, listPlaydates, searchFaqs, searchParks, searchServices } from './catalog';

describe('catalog search', () => {
  it('finds groomers under a price cap', () => {
    const results = searchServices({ category: 'grooming', maxPriceUsd: 50 });
    assert.ok(results.length >= 1);
    assert.ok(results.every((service) => service.category === 'grooming' && service.priceFromUsd <= 50));
  });

  it('returns one service by id', () => {
    const service = getService('svc-uptown-vet');
    assert.equal(service?.name, 'Uptown Neighborhood Vet');
  });

  it('finds fenced parks', () => {
    const parks = searchParks({ fenced: true });
    assert.ok(parks.every((park) => park.fenced));
  });

  it('lists playdates with park names', () => {
    const playdates = listPlaydates({ size: 'small' });
    assert.ok(playdates.some((playdate) => playdate.park.includes('Browder')));
  });

  it('searches FAQs by billing words', () => {
    const faqs = searchFaqs('pays');
    assert.equal(faqs[0]?.id, 'faq-own-ai');
  });
});
