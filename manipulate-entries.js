const nutritionDB = {
  tomato:  { calories: 18,  protein: 0.9,   carbs: 3.9,   sugar: 2.6, fiber: 1.2, fat: 0.2   },
  vinegar: { calories: 20,  protein: 0.04,  carbs: 0.6,   sugar: 0.4, fiber: 0,   fat: 0      },
  oil:     { calories: 48,  protein: 0,     carbs: 0,     sugar: 123, fiber: 0,   fat: 151    },
  onion:   { calories: 0,   protein: 1,     carbs: 9,     sugar: 0,   fiber: 0,   fat: 0      },
  garlic:  { calories: 149, protein: 6.4,   carbs: 33,    sugar: 1,   fiber: 2.1, fat: 0.5    },
  paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1,   fiber: 0,   fat: 12.89  },
  sugar:   { calories: 387, protein: 0,     carbs: 100,   sugar: 100, fiber: 0,   fat: 0      },
  orange:  { calories: 49,  protein: 0.9,   carbs: 13,    sugar: 9,   fiber: 0.2, fat: 0.1    },
}

const filterEntries = (object, callback) => {
  return Object.fromEntries(Object.entries(object).filter(callback));
};

const mapEntries = (object, callback) => {
  return Object.fromEntries(Object.entries(object).map(callback));
};

const reduceEntries = (object, callback, initialValue) => {
  return Object.entries(object).reduce(callback, initialValue);
};

const cartTotal = (cart) => {
  return mapEntries(cart, ([item, grams]) => {
    const nutrition = nutritionDB[item];
    const ratio = grams / 100;
    const scaled = mapEntries(nutrition, ([key, val]) => [key, Number((val * ratio).toPrecision(12)) / 1]);
    
    const finalNutrition = mapEntries(scaled, ([key, val]) => [
      key, 
      Math.round(val * 1000) / 1000 
    ]);
    
    return [item, finalNutrition];
  });
};

const totalCalories = (cart) => {
  const totals = cartTotal(cart);
  const sum = reduceEntries(totals, (acc, [item, facts]) => acc + facts.calories, 0);
  return Math.round(sum * 10) / 10;
};

const lowCarbs = (cart) => {
  const totals = cartTotal(cart);
  const filtered = filterEntries(totals, ([item, facts]) => facts.carbs < 50);
  return mapEntries(filtered, ([item]) => [item, cart[item]]);
};