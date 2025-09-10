interface Product {
    id: string;
    name: string;
    ingredients: string[];
    instruction: string[];
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    difficulty: 'Easy' | 'Hard';
    cuisine: string;
    tags: string[];
    userId: string;
    image: string;
    rating: number;
    reviewCount: number;
    mealType: string[];
}