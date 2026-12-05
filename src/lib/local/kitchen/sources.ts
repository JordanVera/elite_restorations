/**
 * Permit and code facts checked on government sites before they were
 * allowed into kitchen city copy. This module is not rendered on the site.
 * If a city is absent, the page uses only the area profile already in the repo.
 */
export const kitchenPermitSources = {
  houstonPlanningNoZoning: {
    fact: 'Houston does not have a citywide zoning ordinance. Development codes govern subdivision, not land use. Deed restrictions are separate.',
    url: 'https://www.houstontx.gov/planning/developregs',
  },
  houstonFinishWorkExempt: {
    fact: 'Painting, tiling, carpet, and replacing cabinets and countertops do not by themselves require a Houston building permit. Replacing plumbing or electrical fixtures does.',
    url: 'https://www.houstonpermittingcenter.org/media/1871/download?inline=',
  },
  houstonRemodelReview: {
    fact: 'A residential remodel that changes the floor plan is reviewed by the Houston Permitting Center. Flood and structural review can be part of that submittal.',
    url: 'https://www.houstonpermittingcenter.org/hpwcode1135',
  },
  houstonSubstantialImprovement: {
    fact: 'In zones A, AO, or AE, a remodel whose cost reaches 50 percent of appraised value is treated as a substantial improvement. Shaded zone X is called out as different on that permit page.',
    url: 'https://www.houstonpermittingcenter.org/hpwfmo1001',
  },
  harrisCountyDevelopment: {
    fact: 'Harris County requires a permit for development, and a floodplain development permit for work in the floodplain.',
    urls: [
      'https://oce.harriscountytx.gov/Services/Permits/FAQ',
      'https://oce.harriscountytx.gov/Services/Permits/Floodplain-Management',
    ],
  },
  katy: {
    fact: 'Inside the City of Katy, permits are required for remodeling, electrical, plumbing, and adding or removing walls. The city has adopted the 2021 International Building Codes.',
    url: 'https://www.cityofkaty.com/government/city-departments/permits-building',
  },
  pearland: {
    fact: 'Pearland requires a permit to remodel an existing structure and for mechanical, electrical, or plumbing work.',
    url: 'https://www.pearlandtx.gov/departments/community-development/permits',
  },
  sugarLand: {
    fact: 'A Sugar Land dwelling remodel submittal is a description of work and a floor plan showing electrical, plumbing, and mechanical changes. The city has adopted the 2024 International codes, including the residential code.',
    url: 'https://sugarlandtx.gov/2364/Residential',
  },
  bellaire: {
    fact: 'Bellaire Development Services enforces building codes and zoning. Residential remodel applications go through the city portal, which publishes a residential remodel checklist.',
    urls: [
      'https://www.bellairetx.gov/621/Development-Services',
      'https://ci-bellaire-tx.smartgovcommunity.com/Public/DocumentsView',
    ],
  },
  westUniversity: {
    fact: 'West University Place requires a permit before altering, repairing, or improving a building. Permits can include building, plumbing, mechanical, electrical, stormwater, and floodplain. The city has adopted the 2021 International codes.',
    url: 'https://www.westutx.gov/240/Permits',
  },
  richmond: {
    fact: 'Richmond Building Department issues permits inside the city and has adopted the 2024 International Residential Code.',
    url: 'https://www.richmondtx.gov/departments/building-department',
  },
  rosenberg: {
    fact: 'Rosenberg requires a permit to alter or repair a building. Cabinets, countertops, painting, and tiling are listed as finish work that does not require a permit. Electrical and plumbing are separate permits. Adopted codes include the 2018 International Residential Code.',
    url: 'https://www.rosenbergtx.gov/323/Building-Permits-Inspections',
  },
  fulshear: {
    fact: 'Fulshear requires a permit to alter a building or to replace electrical or plumbing systems, including in the ETJ. Cabinets, countertops, tiling, carpet, and painting are listed as exempt finish work.',
    url: 'https://www.fulsheartexas.gov/about-us/departments-h-z/planning-services',
  },
  galveston: {
    fact: 'Galveston Development Services building applications include remodel as a project scope and are submitted electronically.',
    url: 'https://www.galvestontx.gov/DocumentCenter/View/17395/Building-Permit-Application-Revised-2024',
  },
  tdiWind: {
    fact: 'TDI designated catastrophe areas include all of Brazoria, Chambers, and Galveston counties, among other coastal counties, and only specified Harris County cities east of State Highway 146. Most of those areas are in the windborne debris region. Wind speed is per structure. Do not use the words certified or certificate on the page.',
    urls: [
      'https://www.tdi.texas.gov/wind/generalquestio.html',
      'https://www.tdi.texas.gov/Wind/adopted-codes.html',
    ],
  },
  houstonRemodelTiming: {
    fact: 'Houston residential remodel permit HPWCODE1135 lists processing time of 1-15 business days, plan review, and inspections with the permit kept on site.',
    url: 'https://www.houstonpermittingcenter.org/hpwcode1135',
  },
  theWoodlands: {
    fact: 'The Woodlands Township Covenant Administration requires prior written approval for exterior improvements. Neighborhood Criteria vary. Grogan\'s Forest sections 5, 6, and 7 (Cantwell Forest, Avalon Oaks, Dulcimer Woods) are also reviewed with the City of Shenandoah. The township page describes exterior projects, not a county building permit.',
    url: 'https://www.thewoodlandstownship-tx.gov/Departments/Covenant-Administration/Permitting-Process',
  },
} as const;
