export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  serving: string;
}

/**
 * Pre-populated food catalog (per serving values).
 * Stable ids so food-log entries referencing them survive restarts.
 */
export const FOODS_SEED: Food[] = [
  { id: 'food-001', name: 'Chicken Breast (100g)', calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-002', name: 'Chicken Thigh (100g)', calories: 209, protein: 26, carbs: 0, fat: 11, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-003', name: 'Chicken Drumstick (100g)', calories: 172, protein: 28, carbs: 0, fat: 5.7, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-004', name: 'Chicken Wings (100g)', calories: 203, protein: 30.5, carbs: 0, fat: 8.1, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-005', name: 'Grilled Chicken (100g)', calories: 197, protein: 30, carbs: 0, fat: 7.8, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-006', name: 'Boiled Egg (1 large)', calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3, fiber: 0, sugar: 0.6, serving: '1 egg (50g)' },
  { id: 'food-007', name: 'Omelette (2 eggs)', calories: 188, protein: 12, carbs: 1.5, fat: 14, fiber: 0, sugar: 1, serving: '2 eggs' },
  { id: 'food-008', name: 'Egg White (1 large)', calories: 17, protein: 3.6, carbs: 0.2, fat: 0.1, fiber: 0, sugar: 0.2, serving: '1 white (33g)' },
  { id: 'food-009', name: 'Whole Egg (1 large)', calories: 72, protein: 6.3, carbs: 0.4, fat: 4.8, fiber: 0, sugar: 0.4, serving: '1 egg (50g)' },
  { id: 'food-010', name: 'White Rice (cooked, 100g)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, sugar: 0.1, serving: '100g' },
  { id: 'food-011', name: 'Brown Rice (cooked, 100g)', calories: 123, protein: 2.7, carbs: 26, fat: 1, fiber: 1.8, sugar: 0.4, serving: '100g' },
  { id: 'food-012', name: 'Oats (40g dry)', calories: 152, protein: 5.3, carbs: 27, fat: 2.6, fiber: 4, sugar: 0.4, serving: '40g' },
  { id: 'food-013', name: 'Banana (1 medium)', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, fiber: 3.1, sugar: 14, serving: '1 medium (118g)' },
  { id: 'food-014', name: 'Apple (1 medium)', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4.4, sugar: 19, serving: '1 medium (182g)' },
  { id: 'food-015', name: 'Whole Milk (250ml)', calories: 149, protein: 7.7, carbs: 12, fat: 8, fiber: 0, sugar: 12, serving: '250ml' },
  { id: 'food-016', name: 'Skimmed Milk (250ml)', calories: 83, protein: 8.3, carbs: 12, fat: 0.2, fiber: 0, sugar: 12, serving: '250ml' },
  { id: 'food-017', name: 'Paneer (100g)', calories: 265, protein: 18, carbs: 1.2, fat: 21, fiber: 0, sugar: 1.2, serving: '100g' },
  { id: 'food-018', name: 'Dal / Lentil Curry (1 cup)', calories: 198, protein: 12, carbs: 30, fat: 3, fiber: 8, sugar: 3, serving: '1 cup (200g)' },
  { id: 'food-019', name: 'Roti / Chapati (1 medium)', calories: 104, protein: 3, carbs: 18, fat: 2.5, fiber: 2.7, sugar: 0.5, serving: '1 roti (40g)' },
  { id: 'food-020', name: 'White Bread (1 slice)', calories: 79, protein: 2.7, carbs: 15, fat: 1, fiber: 0.8, sugar: 1.4, serving: '1 slice (28g)' },
  { id: 'food-021', name: 'Whole Wheat Bread (1 slice)', calories: 82, protein: 4, carbs: 14, fat: 1.1, fiber: 2, sugar: 1.5, serving: '1 slice (28g)' },
  { id: 'food-022', name: 'Greek Yogurt (170g)', calories: 100, protein: 17, carbs: 6, fat: 0.7, fiber: 0, sugar: 4, serving: '170g' },
  { id: 'food-023', name: 'Plain Yogurt (170g)', calories: 104, protein: 9, carbs: 12, fat: 2.5, fiber: 0, sugar: 12, serving: '170g' },
  { id: 'food-024', name: 'Almonds (28g / handful)', calories: 164, protein: 6, carbs: 6, fat: 14, fiber: 3.5, sugar: 1.2, serving: '28g' },
  { id: 'food-025', name: 'Peanut Butter (2 tbsp)', calories: 188, protein: 8, carbs: 6, fat: 16, fiber: 1.6, sugar: 3, serving: '2 tbsp (32g)' },
  { id: 'food-026', name: 'Salmon (100g)', calories: 208, protein: 20, carbs: 0, fat: 13, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-027', name: 'Broccoli (100g)', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6, sugar: 1.7, serving: '100g' },
  { id: 'food-028', name: 'Sweet Potato (100g)', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3, sugar: 4.2, serving: '100g' },
  { id: 'food-029', name: 'Protein Shake (1 scoop + water)', calories: 130, protein: 25, carbs: 4, fat: 1.5, fiber: 1, sugar: 2, serving: '1 serving' },
  { id: 'food-030', name: 'Orange Juice (250ml)', calories: 112, protein: 1.7, carbs: 26, fat: 0.5, fiber: 0.5, sugar: 21, serving: '250ml' },
  { id: 'food-031', name: 'Cheddar Cheese (28g)', calories: 113, protein: 7, carbs: 0.4, fat: 9.3, fiber: 0, sugar: 0.1, serving: '28g' },
  { id: 'food-032', name: 'Pasta (cooked, 100g)', calories: 131, protein: 5, carbs: 25, fat: 1.1, fiber: 1.8, sugar: 0.6, serving: '100g' },
  { id: 'food-033', name: 'Quinoa (cooked, 100g)', calories: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8, sugar: 0.9, serving: '100g' },
  { id: 'food-034', name: 'Tofu (100g)', calories: 76, protein: 8, carbs: 1.9, fat: 4.8, fiber: 0.3, sugar: 0.6, serving: '100g' },
  { id: 'food-035', name: 'Lentils (cooked, 100g)', calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, sugar: 1.8, serving: '100g' },
  { id: 'food-036', name: 'Spinach (100g)', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, sugar: 0.4, serving: '100g' },
  { id: 'food-037', name: 'Avocado (1/2 medium)', calories: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7, sugar: 0.7, serving: '1/2 (100g)' },
  { id: 'food-038', name: 'Whey Protein (1 scoop)', calories: 120, protein: 24, carbs: 3, fat: 1.5, fiber: 0, sugar: 2, serving: '1 scoop (30g)' },
  { id: 'food-039', name: 'Cottage Cheese (100g)', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, fiber: 0, sugar: 2.7, serving: '100g' },
  { id: 'food-040', name: 'Tuna (canned in water, 100g)', calories: 116, protein: 26, carbs: 0, fat: 0.8, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-041', name: 'Beef Steak (100g)', calories: 271, protein: 25, carbs: 0, fat: 19, fiber: 0, sugar: 0, serving: '100g' },
  { id: 'food-042', name: 'Mixed Nuts (28g)', calories: 173, protein: 5, carbs: 6, fat: 15, fiber: 2.3, sugar: 1.3, serving: '28g' },
  { id: 'food-043', name: 'Chickpeas (cooked, 100g)', calories: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6, sugar: 4.8, serving: '100g' },
  { id: 'food-044', name: 'Blueberries (100g)', calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4, sugar: 10, serving: '100g' },
  { id: 'food-045', name: 'Olive Oil (1 tbsp)', calories: 119, protein: 0, carbs: 0, fat: 13.5, fiber: 0, sugar: 0, serving: '1 tbsp (14g)' },
  { id: 'food-046', name: 'Idli (2 pieces)', calories: 116, protein: 4, carbs: 24, fat: 0.4, fiber: 1.4, sugar: 0.5, serving: '2 idli' },
  { id: 'food-047', name: 'Dosa (1 plain)', calories: 133, protein: 2.7, carbs: 18, fat: 5, fiber: 1.2, sugar: 0.6, serving: '1 dosa' },
  { id: 'food-048', name: 'Honey (1 tbsp)', calories: 64, protein: 0.1, carbs: 17, fat: 0, fiber: 0, sugar: 17, serving: '1 tbsp (21g)' },

  // ---- Biscuits & Cookies (per piece / packet) ----
  { id: 'food-049', name: 'Marie Biscuit (2 pieces)', calories: 56, protein: 0.9, carbs: 10, fat: 1.5, fiber: 0.3, sugar: 3, serving: '2 biscuits (14g)' },
  { id: 'food-050', name: 'Glucose Biscuit / Parle-G (4 pieces)', calories: 138, protein: 2, carbs: 22, fat: 4.4, fiber: 0.5, sugar: 8, serving: '4 biscuits (33g)' },
  { id: 'food-051', name: 'Cream Biscuit (2 pieces)', calories: 100, protein: 1.2, carbs: 14, fat: 4.5, fiber: 0.3, sugar: 7, serving: '2 biscuits (22g)' },
  { id: 'food-052', name: 'Digestive Biscuit (1 piece)', calories: 71, protein: 1, carbs: 10, fat: 3.1, fiber: 0.6, sugar: 2.5, serving: '1 biscuit (15g)' },
  { id: 'food-053', name: 'Chocolate Chip Cookie (1 piece)', calories: 78, protein: 0.9, carbs: 10, fat: 3.9, fiber: 0.4, sugar: 6, serving: '1 cookie (16g)' },
  { id: 'food-054', name: 'Rusk / Toast (2 pieces)', calories: 74, protein: 1.6, carbs: 13, fat: 1.6, fiber: 0.5, sugar: 3, serving: '2 rusks (18g)' },

  // ---- Chips & Namkeen (per packet / serving) ----
  { id: 'food-055', name: 'Potato Chips (small packet)', calories: 160, protein: 2, carbs: 15, fat: 10, fiber: 1.2, sugar: 0.2, serving: '1 packet (30g)' },
  { id: 'food-056', name: 'Banana Chips (handful)', calories: 156, protein: 0.7, carbs: 17, fat: 10, fiber: 2.1, sugar: 5, serving: '30g' },
  { id: 'food-057', name: 'Nachos / Tortilla Chips', calories: 146, protein: 2, carbs: 18, fat: 7.5, fiber: 1.5, sugar: 0.3, serving: '30g' },
  { id: 'food-058', name: 'Aloo Bhujia / Sev', calories: 156, protein: 3.5, carbs: 12, fat: 10.5, fiber: 1.5, sugar: 0.5, serving: '30g' },
  { id: 'food-059', name: 'Popcorn (plain, air-popped)', calories: 93, protein: 3, carbs: 19, fat: 1.1, fiber: 3.6, sugar: 0.2, serving: '1 bowl (25g)' },
  { id: 'food-060', name: 'Salted Peanuts (handful)', calories: 161, protein: 7.3, carbs: 4.6, fat: 14, fiber: 2.4, sugar: 1, serving: '28g' },

  // ---- Indian Sabji / Curries (1 katori ≈ 150g) ----
  { id: 'food-061', name: 'Aloo Gobi (1 katori)', calories: 150, protein: 4, carbs: 18, fat: 7.5, fiber: 4, sugar: 4, serving: '1 katori (150g)' },
  { id: 'food-062', name: 'Bhindi Masala (1 katori)', calories: 158, protein: 3, carbs: 12, fat: 11, fiber: 4.5, sugar: 4, serving: '1 katori (150g)' },
  { id: 'food-063', name: 'Paneer Butter Masala (1 katori)', calories: 300, protein: 11, carbs: 12, fat: 23, fiber: 2, sugar: 6, serving: '1 katori (150g)' },
  { id: 'food-064', name: 'Palak Paneer (1 katori)', calories: 230, protein: 11, carbs: 9, fat: 17, fiber: 3.5, sugar: 3, serving: '1 katori (150g)' },
  { id: 'food-065', name: 'Chole / Chana Masala (1 katori)', calories: 210, protein: 9, carbs: 28, fat: 7, fiber: 8, sugar: 5, serving: '1 katori (150g)' },
  { id: 'food-066', name: 'Rajma (1 katori)', calories: 200, protein: 9, carbs: 30, fat: 4.5, fiber: 9, sugar: 4, serving: '1 katori (150g)' },
  { id: 'food-067', name: 'Mixed Veg Curry (1 katori)', calories: 140, protein: 4, carbs: 16, fat: 7, fiber: 4.5, sugar: 5, serving: '1 katori (150g)' },
  { id: 'food-068', name: 'Baingan Bharta (1 katori)', calories: 130, protein: 3, carbs: 12, fat: 8, fiber: 5, sugar: 6, serving: '1 katori (150g)' },
  { id: 'food-069', name: 'Aloo Matar (1 katori)', calories: 165, protein: 5, carbs: 22, fat: 6.5, fiber: 5, sugar: 5, serving: '1 katori (150g)' },
  { id: 'food-070', name: 'Sambar (1 katori)', calories: 120, protein: 6, carbs: 18, fat: 3, fiber: 5, sugar: 3, serving: '1 katori (150g)' },
  { id: 'food-071', name: 'Dal Tadka (1 katori)', calories: 170, protein: 9, carbs: 22, fat: 5, fiber: 6, sugar: 2, serving: '1 katori (150g)' },
  { id: 'food-072', name: 'Bhindi Fry (1 katori)', calories: 145, protein: 2.5, carbs: 10, fat: 10.5, fiber: 4, sugar: 3, serving: '1 katori (150g)' },

  // ---- Vegetables (raw / basic, per 100g) ----
  { id: 'food-073', name: 'Potato (raw, 100g)', calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2, sugar: 0.8, serving: '100g' },
  { id: 'food-074', name: 'Onion (100g)', calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7, sugar: 4.2, serving: '100g' },
  { id: 'food-075', name: 'Tomato (100g)', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, sugar: 2.6, serving: '100g' },
  { id: 'food-076', name: 'Carrot (100g)', calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2, fiber: 2.8, sugar: 4.7, serving: '100g' },
  { id: 'food-077', name: 'Cauliflower (100g)', calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2, sugar: 1.9, serving: '100g' },
  { id: 'food-078', name: 'Cabbage (100g)', calories: 25, protein: 1.3, carbs: 5.8, fat: 0.1, fiber: 2.5, sugar: 3.2, serving: '100g' },
  { id: 'food-079', name: 'Green Peas (100g)', calories: 81, protein: 5.4, carbs: 14, fat: 0.4, fiber: 5.7, sugar: 5.7, serving: '100g' },
  { id: 'food-080', name: 'Capsicum / Bell Pepper (100g)', calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1, sugar: 4.2, serving: '100g' },
  { id: 'food-081', name: 'Cucumber (100g)', calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5, sugar: 1.7, serving: '100g' },
  { id: 'food-082', name: 'Beetroot (100g)', calories: 43, protein: 1.6, carbs: 10, fat: 0.2, fiber: 2.8, sugar: 6.8, serving: '100g' },

  // ---- Fruits (per piece / cup, measures vary) ----
  { id: 'food-083', name: 'Mango (1 cup sliced)', calories: 99, protein: 1.4, carbs: 25, fat: 0.6, fiber: 2.6, sugar: 23, serving: '1 cup (165g)' },
  { id: 'food-084', name: 'Grapes (1 cup)', calories: 104, protein: 1.1, carbs: 27, fat: 0.2, fiber: 1.4, sugar: 23, serving: '1 cup (151g)' },
  { id: 'food-085', name: 'Watermelon (1 cup diced)', calories: 46, protein: 0.9, carbs: 11.5, fat: 0.2, fiber: 0.6, sugar: 9.4, serving: '1 cup (152g)' },
  { id: 'food-086', name: 'Papaya (1 cup cubed)', calories: 62, protein: 0.7, carbs: 16, fat: 0.4, fiber: 2.5, sugar: 11, serving: '1 cup (145g)' },
  { id: 'food-087', name: 'Guava (1 medium)', calories: 37, protein: 1.4, carbs: 7.9, fat: 0.5, fiber: 3, sugar: 4.9, serving: '1 fruit (55g)' },
  { id: 'food-088', name: 'Pomegranate (1/2 cup arils)', calories: 72, protein: 1.5, carbs: 16, fat: 1, fiber: 3.5, sugar: 12, serving: '1/2 cup (87g)' },
  { id: 'food-089', name: 'Pineapple (1 cup chunks)', calories: 82, protein: 0.9, carbs: 22, fat: 0.2, fiber: 2.3, sugar: 16, serving: '1 cup (165g)' },
  { id: 'food-090', name: 'Strawberries (1 cup)', calories: 49, protein: 1, carbs: 12, fat: 0.5, fiber: 3, sugar: 7.4, serving: '1 cup (152g)' },
  { id: 'food-091', name: 'Pear (1 medium)', calories: 101, protein: 0.6, carbs: 27, fat: 0.2, fiber: 5.5, sugar: 17, serving: '1 fruit (178g)' },
  { id: 'food-092', name: 'Kiwi (1 medium)', calories: 42, protein: 0.8, carbs: 10, fat: 0.4, fiber: 2.1, sugar: 6.2, serving: '1 fruit (69g)' },
  { id: 'food-093', name: 'Orange (1 medium)', calories: 62, protein: 1.2, carbs: 15, fat: 0.2, fiber: 3.1, sugar: 12, serving: '1 fruit (131g)' },
  { id: 'food-094', name: 'Grapefruit (1/2 medium)', calories: 52, protein: 1, carbs: 13, fat: 0.2, fiber: 2, sugar: 8.5, serving: '1/2 fruit (123g)' },

  // ---- Branded biscuits & cookies (Unibic / Sunfeast) ----
  { id: 'food-095', name: 'Unibic Choco Chip Cookies (2 pieces)', calories: 124, protein: 1.4, carbs: 16, fat: 6, fiber: 0.5, sugar: 8.5, serving: '2 cookies (24g)' },
  { id: 'food-096', name: 'Unibic Butter Cookies (2 pieces)', calories: 112, protein: 1.3, carbs: 14, fat: 5.6, fiber: 0.3, sugar: 6, serving: '2 cookies (22g)' },
  { id: 'food-097', name: 'Unibic Oatmeal Cookies (2 pieces)', calories: 105, protein: 1.6, carbs: 14, fat: 4.8, fiber: 1.2, sugar: 6.5, serving: '2 cookies (22g)' },
  { id: 'food-098', name: 'Sunfeast Marie Light (3 pieces)', calories: 62, protein: 1, carbs: 11, fat: 1.6, fiber: 0.3, sugar: 3, serving: '3 biscuits (15g)' },
  { id: 'food-099', name: 'Sunfeast Bourbon (2 pieces)', calories: 150, protein: 1.8, carbs: 22, fat: 6.2, fiber: 0.6, sugar: 13, serving: '2 biscuits (30g)' },
  { id: 'food-100', name: 'Sunfeast Dark Fantasy Choco Fills (1 piece)', calories: 85, protein: 1, carbs: 11, fat: 4.2, fiber: 0.4, sugar: 7, serving: '1 biscuit (18g)' },
  { id: 'food-101', name: "Sunfeast Mom's Magic Butter Cookies (2 pieces)", calories: 120, protein: 1.4, carbs: 15, fat: 6, fiber: 0.3, sugar: 6.5, serving: '2 cookies (23g)' },
  { id: 'food-102', name: 'Sunfeast Glucose Biscuits (4 pieces)', calories: 130, protein: 2, carbs: 21, fat: 4, fiber: 0.5, sugar: 7.5, serving: '4 biscuits (31g)' },

  // ---- Potato biscuits / crackers (savoury) ----
  { id: 'food-103', name: 'Potato Biscuit / Savoury Cracker (5 pieces)', calories: 122, protein: 1.6, carbs: 16, fat: 5.5, fiber: 0.7, sugar: 1, serving: '5 biscuits (25g)' },
  { id: 'food-104', name: 'Baked Potato Cracker (1 small pack)', calories: 118, protein: 2, carbs: 18, fat: 4, fiber: 1, sugar: 1.2, serving: '1 pack (28g)' },
  { id: 'food-105', name: 'Salted Potato Cracker (handful)', calories: 134, protein: 1.8, carbs: 17, fat: 6.5, fiber: 0.8, sugar: 1, serving: '30g' },
];
