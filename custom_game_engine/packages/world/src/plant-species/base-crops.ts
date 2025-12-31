import type { PlantSpecies } from '@ai-village/core';

/**
 * Basic crop plants for farming
 */

export const WHEAT: PlantSpecies = {
  id: 'wheat',
  name: 'Wheat',
  category: 'crop',
  biomes: ['plains', 'grassland'],
  rarity: 'common',

  // Lifecycle transitions
  stageTransitions: [
    {
      from: 'seed',
      to: 'germinating',
      baseDuration: 2, // 2 days
      conditions: {
        minHydration: 30,
        minTemperature: 10,
        minNutrition: 20
      },
      onTransition: [{ type: 'become_visible' }]
    },
    {
      from: 'germinating',
      to: 'sprout',
      baseDuration: 3,
      conditions: {
        minHydration: 20,
        minHealth: 50
      },
      onTransition: []
    },
    {
      from: 'sprout',
      to: 'vegetative',
      baseDuration: 7,
      conditions: {
        minHydration: 20,
        minNutrition: 30
      },
      onTransition: []
    },
    {
      from: 'vegetative',
      to: 'flowering',
      baseDuration: 10,
      conditions: {
        minHydration: 30,
        minNutrition: 40
      },
      onTransition: [{ type: 'spawn_flowers', params: { count: '5-10' } }]
    },
    {
      from: 'flowering',
      to: 'fruiting',
      baseDuration: 5,
      conditions: {
        minHydration: 20
      },
      onTransition: [{ type: 'flowers_become_fruit' }]
    },
    {
      from: 'fruiting',
      to: 'mature',
      baseDuration: 7,
      conditions: {
        minHydration: 20
      },
      onTransition: [{ type: 'fruit_ripens' }, { type: 'produce_seeds' }]
    },
    {
      from: 'mature',
      to: 'seeding',
      baseDuration: 5,
      conditions: {},
      onTransition: [{ type: 'drop_seeds', params: { radius: 2 } }]
    },
    {
      from: 'seeding',
      to: 'senescence',
      baseDuration: 3,
      conditions: {},
      onTransition: []
    },
    {
      from: 'senescence',
      to: 'decay',
      baseDuration: 2,
      conditions: {},
      onTransition: [{ type: 'return_nutrients_to_soil' }]
    },
    {
      from: 'decay',
      to: 'dead',
      baseDuration: 1,
      conditions: {},
      onTransition: [{ type: 'remove_plant' }]
    }
  ],

  // Base genetics
  baseGenetics: {
    growthRate: 1.0,
    yieldAmount: 1.0,
    diseaseResistance: 40,
    droughtTolerance: 30,
    coldTolerance: 50,
    flavorProfile: 60,
    mutations: []
  },

  // Seed production
  seedsPerPlant: 20,
  seedDispersalRadius: 2,
  requiresDormancy: false,

  // Environmental preferences
  optimalTemperatureRange: [15, 25],
  optimalMoistureRange: [40, 70],
  preferredSeasons: ['spring', 'summer'],

  // Properties
  properties: {
    edible: true,
    nutritionValue: 50,
    taste: {
      sweet: 0.2,
      bitter: 0.1,
      sour: 0.0,
      savory: 0.4,
      spicy: 0.0,
      aromatic: 0.3
    },
    crafting: {
      fiber: {
        strength: 0.4,
        flexibility: 0.6,
        waterResistance: 0.3
      }
    },
    environmental: {
      soilEffects: {
        nitrogenFixer: false,
        nutrientAccumulator: ['nitrogen'], // Wheat consumes nitrogen heavily
        fertilityOnDecay: 3 // Returns some fertility when composted
      }
    }
  },

  // Visual
  sprites: {
    seed: 'wheat-seed',
    sprout: 'wheat-sprout',
    vegetative: 'wheat-vegetative',
    flowering: 'wheat-flowering',
    fruiting: 'wheat-fruiting',
    mature: 'wheat-mature',
    seeding: 'wheat-seeding',
    withered: 'wheat-withered'
  }
};

export const CARROT: PlantSpecies = {
  id: 'carrot',
  name: 'Carrot',
  category: 'crop',
  biomes: ['plains', 'grassland'],
  rarity: 'common',

  stageTransitions: [
    {
      from: 'seed',
      to: 'germinating',
      baseDuration: 3,
      conditions: { minHydration: 40, minTemperature: 12, minNutrition: 30 },
      onTransition: [{ type: 'become_visible' }]
    },
    {
      from: 'germinating',
      to: 'sprout',
      baseDuration: 4,
      conditions: { minHydration: 30, minHealth: 50 },
      onTransition: []
    },
    {
      from: 'sprout',
      to: 'vegetative',
      baseDuration: 14,
      conditions: { minHydration: 30, minNutrition: 40 },
      onTransition: []
    },
    {
      from: 'vegetative',
      to: 'mature',
      baseDuration: 21,
      conditions: { minHydration: 30, minNutrition: 50 },
      onTransition: [{ type: 'produce_seeds' }]
    },
    {
      from: 'mature',
      to: 'seeding',
      baseDuration: 7,
      conditions: {},
      onTransition: [{ type: 'drop_seeds', params: { radius: 1 } }]
    },
    {
      from: 'seeding',
      to: 'senescence',
      baseDuration: 3,
      conditions: {},
      onTransition: []
    },
    {
      from: 'senescence',
      to: 'decay',
      baseDuration: 2,
      conditions: {},
      onTransition: [{ type: 'return_nutrients_to_soil' }]
    },
    {
      from: 'decay',
      to: 'dead',
      baseDuration: 1,
      conditions: {},
      onTransition: [{ type: 'remove_plant' }]
    }
  ],

  baseGenetics: {
    growthRate: 0.8,
    yieldAmount: 1.2,
    diseaseResistance: 50,
    droughtTolerance: 40,
    coldTolerance: 60,
    flavorProfile: 70,
    mutations: []
  },

  seedsPerPlant: 15,
  seedDispersalRadius: 1,
  requiresDormancy: false,

  optimalTemperatureRange: [12, 22],
  optimalMoistureRange: [50, 80],
  preferredSeasons: ['spring', 'fall'],

  properties: {
    edible: true,
    nutritionValue: 40,
    taste: {
      sweet: 0.6,
      bitter: 0.0,
      sour: 0.0,
      savory: 0.2,
      spicy: 0.0,
      aromatic: 0.2
    },
    environmental: {
      soilEffects: {
        nitrogenFixer: false,
        nutrientAccumulator: ['potassium'], // Root crops need potassium
        fertilityOnDecay: 4 // Root crops add good organic matter
      }
    }
  },

  sprites: {
    seed: 'carrot-seed',
    sprout: 'carrot-sprout',
    vegetative: 'carrot-vegetative',
    flowering: 'carrot-flowering',
    fruiting: 'carrot-fruiting',
    mature: 'carrot-mature',
    seeding: 'carrot-seeding',
    withered: 'carrot-withered'
  }
};

export const POTATO: PlantSpecies = {
  id: 'potato',
  name: 'Potato',
  category: 'crop',
  biomes: ['plains', 'grassland'],
  rarity: 'common',

  stageTransitions: [
    {
      from: 'seed',
      to: 'germinating',
      baseDuration: 4,
      conditions: { minHydration: 35, minTemperature: 10, minNutrition: 25 },
      onTransition: [{ type: 'become_visible' }]
    },
    {
      from: 'germinating',
      to: 'sprout',
      baseDuration: 5,
      conditions: { minHydration: 30, minHealth: 50 },
      onTransition: []
    },
    {
      from: 'sprout',
      to: 'vegetative',
      baseDuration: 10,
      conditions: { minHydration: 30, minNutrition: 35 },
      onTransition: []
    },
    {
      from: 'vegetative',
      to: 'flowering',
      baseDuration: 12,
      conditions: { minHydration: 35, minNutrition: 40 },
      onTransition: [{ type: 'spawn_flowers', params: { count: '4-8' } }]
    },
    {
      from: 'flowering',
      to: 'fruiting',
      baseDuration: 8,
      conditions: { minHydration: 30 },
      onTransition: [{ type: 'flowers_become_fruit' }]
    },
    {
      from: 'fruiting',
      to: 'mature',
      baseDuration: 14,
      conditions: { minHydration: 30 },
      onTransition: [{ type: 'fruit_ripens' }, { type: 'produce_seeds' }]
    },
    {
      from: 'mature',
      to: 'seeding',
      baseDuration: 7,
      conditions: {},
      onTransition: [{ type: 'drop_seeds', params: { radius: 2 } }]
    },
    {
      from: 'seeding',
      to: 'senescence',
      baseDuration: 4,
      conditions: {},
      onTransition: []
    },
    {
      from: 'senescence',
      to: 'decay',
      baseDuration: 3,
      conditions: {},
      onTransition: [{ type: 'return_nutrients_to_soil' }]
    },
    {
      from: 'decay',
      to: 'dead',
      baseDuration: 1,
      conditions: {},
      onTransition: [{ type: 'remove_plant' }]
    }
  ],

  baseGenetics: {
    growthRate: 0.9,
    yieldAmount: 1.5,
    diseaseResistance: 45,
    droughtTolerance: 35,
    coldTolerance: 55,
    flavorProfile: 65,
    mutations: []
  },

  seedsPerPlant: 12,
  seedDispersalRadius: 2,
  requiresDormancy: false,

  optimalTemperatureRange: [10, 20],
  optimalMoistureRange: [45, 75],
  preferredSeasons: ['spring', 'fall'],

  properties: {
    edible: true,
    nutritionValue: 60,
    taste: {
      sweet: 0.3,
      bitter: 0.0,
      sour: 0.0,
      savory: 0.5,
      spicy: 0.0,
      aromatic: 0.1
    },
    environmental: {
      soilEffects: {
        nitrogenFixer: false,
        nutrientAccumulator: ['phosphorus', 'potassium'], // Potatoes are heavy feeders
        fertilityOnDecay: 5
      }
    }
  },

  sprites: {
    seed: 'potato-seed',
    sprout: 'potato-sprout',
    vegetative: 'potato-vegetative',
    flowering: 'potato-flowering',
    fruiting: 'potato-fruiting',
    mature: 'potato-mature',
    seeding: 'potato-seeding',
    withered: 'potato-withered'
  }
};

export const BEAN: PlantSpecies = {
  id: 'bean',
  name: 'Bean',
  category: 'crop',
  biomes: ['plains', 'grassland'],
  rarity: 'common',

  stageTransitions: [
    {
      from: 'seed',
      to: 'germinating',
      baseDuration: 1.5,
      conditions: { minHydration: 40, minTemperature: 15, minNutrition: 15 },
      onTransition: [{ type: 'become_visible' }]
    },
    {
      from: 'germinating',
      to: 'sprout',
      baseDuration: 2,
      conditions: { minHydration: 30, minHealth: 50 },
      onTransition: []
    },
    {
      from: 'sprout',
      to: 'vegetative',
      baseDuration: 7,
      conditions: { minHydration: 30, minNutrition: 20 },
      onTransition: []
    },
    {
      from: 'vegetative',
      to: 'flowering',
      baseDuration: 10,
      conditions: { minHydration: 35, minNutrition: 20 },
      onTransition: [{ type: 'spawn_flowers', params: { count: '8-15' } }]
    },
    {
      from: 'flowering',
      to: 'fruiting',
      baseDuration: 7,
      conditions: { minHydration: 30 },
      onTransition: [{ type: 'flowers_become_fruit' }]
    },
    {
      from: 'fruiting',
      to: 'mature',
      baseDuration: 10,
      conditions: { minHydration: 30 },
      onTransition: [{ type: 'fruit_ripens' }, { type: 'produce_seeds' }]
    },
    {
      from: 'mature',
      to: 'seeding',
      baseDuration: 5,
      conditions: {},
      onTransition: [{ type: 'drop_seeds', params: { radius: 2 } }]
    },
    {
      from: 'seeding',
      to: 'senescence',
      baseDuration: 3,
      conditions: {},
      onTransition: []
    },
    {
      from: 'senescence',
      to: 'decay',
      baseDuration: 2,
      conditions: {},
      onTransition: [{ type: 'return_nutrients_to_soil' }]
    },
    {
      from: 'decay',
      to: 'dead',
      baseDuration: 1,
      conditions: {},
      onTransition: [{ type: 'remove_plant' }]
    }
  ],

  baseGenetics: {
    growthRate: 1.1,
    yieldAmount: 1.3,
    diseaseResistance: 50,
    droughtTolerance: 40,
    coldTolerance: 35,
    flavorProfile: 65,
    mutations: []
  },

  seedsPerPlant: 25,
  seedDispersalRadius: 2,
  requiresDormancy: false,

  optimalTemperatureRange: [18, 28],
  optimalMoistureRange: [45, 75],
  preferredSeasons: ['spring', 'summer'],

  properties: {
    edible: true,
    nutritionValue: 45,
    taste: {
      sweet: 0.2,
      bitter: 0.1,
      sour: 0.0,
      savory: 0.5,
      spicy: 0.0,
      aromatic: 0.3
    },
    environmental: {
      companionEffects: {
        benefitsNearby: ['corn', 'squash', 'carrot'],
        attracts: ['bee']
      },
      soilEffects: {
        nitrogenFixer: true, // LEGUME: Fixes atmospheric nitrogen!
        fertilityOnDecay: 8 // Returns significant nitrogen to soil
      }
    }
  },

  sprites: {
    seed: 'bean-seed',
    sprout: 'bean-sprout',
    vegetative: 'bean-vegetative',
    flowering: 'bean-flowering',
    fruiting: 'bean-fruiting',
    mature: 'bean-mature',
    seeding: 'bean-seeding',
    withered: 'bean-withered'
  }
};

export const PEA: PlantSpecies = {
  id: 'pea',
  name: 'Pea',
  category: 'crop',
  biomes: ['plains', 'grassland'],
  rarity: 'common',

  stageTransitions: [
    {
      from: 'seed',
      to: 'germinating',
      baseDuration: 1.5,
      conditions: { minHydration: 35, minTemperature: 8, minNutrition: 15 },
      onTransition: [{ type: 'become_visible' }]
    },
    {
      from: 'germinating',
      to: 'sprout',
      baseDuration: 2,
      conditions: { minHydration: 25, minHealth: 50 },
      onTransition: []
    },
    {
      from: 'sprout',
      to: 'vegetative',
      baseDuration: 6,
      conditions: { minHydration: 25, minNutrition: 18 },
      onTransition: []
    },
    {
      from: 'vegetative',
      to: 'flowering',
      baseDuration: 8,
      conditions: { minHydration: 30, minNutrition: 18 },
      onTransition: [{ type: 'spawn_flowers', params: { count: '10-20' } }]
    },
    {
      from: 'flowering',
      to: 'fruiting',
      baseDuration: 5,
      conditions: { minHydration: 28 },
      onTransition: [{ type: 'flowers_become_fruit' }]
    },
    {
      from: 'fruiting',
      to: 'mature',
      baseDuration: 8,
      conditions: { minHydration: 28 },
      onTransition: [{ type: 'fruit_ripens' }, { type: 'produce_seeds' }]
    },
    {
      from: 'mature',
      to: 'seeding',
      baseDuration: 4,
      conditions: {},
      onTransition: [{ type: 'drop_seeds', params: { radius: 1 } }]
    },
    {
      from: 'seeding',
      to: 'senescence',
      baseDuration: 2,
      conditions: {},
      onTransition: []
    },
    {
      from: 'senescence',
      to: 'decay',
      baseDuration: 1.5,
      conditions: {},
      onTransition: [{ type: 'return_nutrients_to_soil' }]
    },
    {
      from: 'decay',
      to: 'dead',
      baseDuration: 0.5,
      conditions: {},
      onTransition: [{ type: 'remove_plant' }]
    }
  ],

  baseGenetics: {
    growthRate: 1.2,
    yieldAmount: 1.4,
    diseaseResistance: 45,
    droughtTolerance: 35,
    coldTolerance: 65, // Peas tolerate cold well
    flavorProfile: 70,
    mutations: []
  },

  seedsPerPlant: 30,
  seedDispersalRadius: 1,
  requiresDormancy: false,

  optimalTemperatureRange: [10, 22],
  optimalMoistureRange: [40, 70],
  preferredSeasons: ['spring', 'fall'],

  properties: {
    edible: true,
    nutritionValue: 42,
    taste: {
      sweet: 0.5,
      bitter: 0.0,
      sour: 0.0,
      savory: 0.4,
      spicy: 0.0,
      aromatic: 0.2
    },
    environmental: {
      companionEffects: {
        benefitsNearby: ['carrot', 'radish', 'turnip'],
        attracts: ['bee']
      },
      soilEffects: {
        nitrogenFixer: true, // LEGUME: Fixes atmospheric nitrogen!
        fertilityOnDecay: 7 // Returns nitrogen to soil
      }
    }
  },

  sprites: {
    seed: 'pea-seed',
    sprout: 'pea-sprout',
    vegetative: 'pea-vegetative',
    flowering: 'pea-flowering',
    fruiting: 'pea-fruiting',
    mature: 'pea-mature',
    seeding: 'pea-seeding',
    withered: 'pea-withered'
  }
};

export const BASE_CROPS = [WHEAT, CARROT, POTATO, BEAN, PEA];
