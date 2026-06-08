import React from 'react';
import './FoodCategoryIcon.css';
import { Leaf, Coffee, Apple, Pizza, Carrot, Fish, Croissant, Utensils } from 'lucide-react';

const iconMap = {
  vegan: Leaf,
  beverage: Coffee,
  fruits: Apple,
  fastfood: Pizza,
  vegetable: Carrot,
  seafood: Fish,
  bakery: Croissant,
  meals: Utensils
};

export const FoodCategoryIcon = ({ 
  category, 
  label, 
  active = false,
  onClick
}) => {
  const IconComponent = iconMap[category] || Leaf;

  return (
    <div 
      className={`category-icon ${active ? 'category-icon--active' : ''}`}
      onClick={onClick}
    >
      <div className="category-icon__circle">
        <IconComponent size={24} strokeWidth={1.5} />
      </div>
      {label && <span className="category-icon__label">{label}</span>}
    </div>
  );
};
