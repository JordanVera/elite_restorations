/** Spanish renderings of English area-profile road and county phrases. */

const roadsEs: Record<string, string> = {
  'Bellaire Boulevard or Beechnut': 'Bellaire Boulevard o Beechnut',
  'Beltway 8 and I-45': 'el Beltway 8 y la Interestatal 45',
  'Beltway 8 and the southern freeways': 'el Beltway 8 y las autopistas del sur',
  'Beltway 8 toward Interstate 45': 'el Beltway 8 hacia la Interestatal 45',
  'FM 1093 west': 'la FM 1093 al oeste',
  'Highway 290 or the Grand Parkway to FM 1488': 'la Highway 290 o el Grand Parkway hasta la FM 1488',
  'Highway 6 north past Interstate 10 to Clay Road':
    'la Highway 6 al norte, pasando la Interestatal 10, hasta Clay Road',
  'Highway 6 north to I-10': 'la Highway 6 al norte hasta la Interestatal 10',
  'Highway 6 or US-90A': 'la Highway 6 o la US-90A',
  'Highway 6 or the Beltway to US 290': 'la Highway 6 o el Beltway hasta la US 290',
  'Highway 6 or the Fort Bend Tollway': 'la Highway 6 o el Fort Bend Tollway',
  'Highway 6 south or the Fort Bend Parkway': 'la Highway 6 al sur o el Fort Bend Parkway',
  'Highway 6 south to Sienna Parkway': 'la Highway 6 al sur hasta Sienna Parkway',
  'Highway 6 toward Clay Road': 'la Highway 6 hacia Clay Road',
  'I-10 east': 'la Interestatal 10 al este',
  'I-10 east, then north of downtown': 'la Interestatal 10 al este, y después al norte del centro',
  'I-10 or the Westpark Tollway': 'la Interestatal 10 o el Westpark Tollway',
  'I-10 toward Gessner': 'la Interestatal 10 hacia Gessner',
  'I-45 south': 'la Interestatal 45 al sur',
  'Interstate 45 north': 'la Interestatal 45 al norte',
  'Interstate 45 north or the Hardy Toll Road': 'la Interestatal 45 al norte o el Hardy Toll Road',
  'Interstate 45 south': 'la Interestatal 45 al sur',
  'Interstate 69 north': 'la Interestatal 69 al norte',
  'Interstate 69 northeast': 'la Interestatal 69 al noreste',
  'Interstate 69 southwest past Sugar Land': 'la Interestatal 69 al suroeste, pasando Sugar Land',
  'Interstate 69 to FM 1960': 'la Interestatal 69 hasta la FM 1960',
  'Memorial Drive': 'Memorial Drive',
  'Memorial Drive or I-10': 'Memorial Drive o la Interestatal 10',
  'Memorial Drive or San Felipe': 'Memorial Drive o San Felipe',
  'US 290 northwest': 'la US 290 al noroeste',
  'US 290 northwest to Fry Road': 'la US 290 al noroeste hasta Fry Road',
  'US 290 northwest to Highway 249': 'la US 290 al noroeste hasta la Highway 249',
  'US 290 northwest, then Tuckerton Road': 'la US 290 al noroeste, y después Tuckerton Road',
  'US-90A or the Grand Parkway': 'la US-90A o el Grand Parkway',
  Westheimer: 'Westheimer',
  'Westheimer Parkway or Fry Road': 'Westheimer Parkway o Fry Road',
  'Westheimer or Richmond': 'Westheimer o Richmond',
  'Westheimer or San Felipe': 'Westheimer o San Felipe',
  'Westheimer past the Galleria': 'Westheimer, pasando la Galleria',
  'the Beltway to I-45, or the Grand Parkway': 'el Beltway hasta la Interestatal 45, o el Grand Parkway',
  'the Westpark Tollway': 'el Westpark Tollway',
  'the Westpark Tollway or Bellaire Boulevard': 'el Westpark Tollway o Bellaire Boulevard',
  'the Westpark Tollway or US-59': 'el Westpark Tollway o la US-59',
  'the Westpark Tollway or US-59 toward Holcombe': 'el Westpark Tollway o la US-59 hacia Holcombe',
  'the Westpark Tollway, Westheimer, or I-10': 'el Westpark Tollway, Westheimer o la Interestatal 10',
};

const countiesEs: Record<string, string> = {
  'mostly in Harris County, with city limits that also reach Fort Bend and Montgomery counties':
    'sobre todo en el condado de Harris, con límites que también llegan a Fort Bend y Montgomery',
  'in Harris County': 'en el condado de Harris',
  'across Harris, Fort Bend, and Waller counties':
    'entre los condados de Harris, Fort Bend y Waller',
  'in Fort Bend County': 'en el condado de Fort Bend',
  'mostly in Fort Bend County, with a portion in Harris County':
    'sobre todo en el condado de Fort Bend, con una porción en Harris',
  'in Fort Bend and Harris counties': 'en los condados de Fort Bend y Harris',
  'mostly in Brazoria County, with parts in Harris and Fort Bend counties':
    'sobre todo en el condado de Brazoria, con partes en Harris y Fort Bend',
  'in Harris and Chambers counties': 'en los condados de Harris y Chambers',
  'in Galveston County': 'en el condado de Galveston',
  'mostly in Montgomery County, with a southern portion in Harris County':
    'sobre todo en el condado de Montgomery, con una porción sur en Harris',
  'in Montgomery County': 'en el condado de Montgomery',
  'in Harris County, inside the City of Houston': 'en el condado de Harris, dentro de la ciudad de Houston',
  'in Fort Bend County, beside Richmond': 'en el condado de Fort Bend, junto a Richmond',
  'in Harris County as its own city': 'en el condado de Harris, como ciudad propia',
  'in unincorporated Harris County, north of US 290':
    'en el condado de Harris no incorporado, al norte de la US 290',
  'in unincorporated Harris County, north of Cypress Creek':
    'en el condado de Harris no incorporado, al norte de Cypress Creek',
  'in Missouri City, in Fort Bend County': 'en Missouri City, en el condado de Fort Bend',
  'in Harris County, with addresses in the City of Houston and in unincorporated Harris County':
    'en el condado de Harris, con direcciones en la ciudad de Houston y en el condado no incorporado',
  'in Harris County, with addresses in the City of Houston, in unincorporated Harris County, and near other city limits':
    'en el condado de Harris, con direcciones en Houston, en el condado no incorporado y cerca de otros límites',
  'in unincorporated Harris County, along FM 1960 between Humble and Lake Houston':
    'en el condado de Harris no incorporado, sobre la FM 1960 entre Humble y Lake Houston',
  'mostly in Galveston County, with a northern portion in Harris County':
    'sobre todo en el condado de Galveston, con una porción norte en Harris',
  'mostly in Galveston County, with a portion in Harris County':
    'sobre todo en el condado de Galveston, con una porción en Harris',
};

export function spanishRoads(roads: string) {
  const translated = roadsEs[roads];
  if (!translated) throw new Error(`Missing Spanish roads for: ${roads}`);
  return translated;
}

export function spanishCounty(county: string) {
  const translated = countiesEs[county];
  if (!translated) throw new Error(`Missing Spanish county for: ${county}`);
  return translated;
}
