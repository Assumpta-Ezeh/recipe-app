interface Product {
    id: string;
    name: string;
    ingredients: string[];
    instructions: string[];
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    servings: number;
    difficulty: string;
    cuisine: string;
    caloriesPerServing: string;
    tags: string;
    image: string;
    rating: number;
    reviewCount: number;
    mealType: string[];
    } 

interface FilterItemsProps {
  name?: string;
  category?: string;
  sort?: string;
  minPrice?: number;
  maxPrice?: number;
}