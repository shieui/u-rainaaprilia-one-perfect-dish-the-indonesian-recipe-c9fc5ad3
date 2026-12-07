// Soto Ayam Lamongan — a golden East Javanese chicken soup.
// Writes one concrete recipe to /output/entry.txt. Stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Soto Ayam Lamongan — East Java
Serves 4

Ingredients
- 500 g chicken thighs
- 1.5 L water
- 2 lemongrass stalks, bruised; 3 kaffir lime leaves; 2 cm galangal
- 4 garlic, 3 shallots, 2 cm turmeric, 1 tsp coriander, 1/2 tsp pepper, blended
- 2 tbsp oil
- 100 g bean sprouts; 100 g rice vermicelli, soaked
- 2 eggs, boiled
- Spring onion, celery, fried shallots, lime, sambal
- Koya: 50 g prawn crackers ground with 2 fried garlic cloves
- Salt, pinch of sugar

Steps
1. Simmer chicken in water 30 min over medium heat until tender, skimming foam. Remove, shred; keep broth.
2. Fry the spice paste in oil 4 min over medium heat until fragrant, oil separates.
3. Stir paste into broth with lemongrass, lime leaves, galangal; simmer 10 min. Season.
4. Bowl vermicelli, sprouts, chicken; ladle over hot broth.
5. Top with egg, spring onion, celery, shallots and koya. Serve with lime and sambal.

Turmeric-gold broth, fragrant with lemongrass and lime leaf; koya melts in and thickens every spoonful.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
