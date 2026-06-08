import React, { useState } from 'react';
import { Typography } from '../components/Typography';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FoodCategoryIcon } from '../components/FoodCategoryIcon';
import { MapPin, ChevronDown, Leaf, Store } from 'lucide-react';

export const HomeScreen = () => {
  const [activeCategory, setActiveCategory] = useState('bakery');

  const categories = [
    { id: 'bakery', label: 'Bakery', type: 'bakery' },
    { id: 'meals', label: 'Meals', type: 'meals' },
    { id: 'fruits', label: 'Fruits', type: 'fruits' },
    { id: 'vegan', label: 'Vegan', type: 'vegan' }
  ];

  const products = [
    {
      id: 1,
      name: 'Assorted Pastries Box',
      merchant: 'Daily Bread Bakery',
      originalPrice: '$12.00',
      discountedPrice: '$4.50',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      name: 'Vegan Buddha Bowl',
      merchant: 'Green Earth Cafe',
      originalPrice: '$15.00',
      discountedPrice: '$6.00',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      name: 'Imperfect Apples Bag',
      merchant: 'Local Farmers Market',
      originalPrice: '$8.00',
      discountedPrice: '$3.00',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      name: 'Surplus Sushi Set',
      merchant: 'Ocean Catch',
      originalPrice: '$20.00',
      discountedPrice: '$8.50',
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <>
      <header className="header">
        <div className="header__top">
          <div>
            <Typography variant="caption" color="secondary">Your Location</Typography>
            <div className="location-picker">
              <MapPin size={16} className="text-primary" />
              <Typography variant="body" className="font-semibold">Central Campus</Typography>
              <ChevronDown size={16} className="text-muted" />
            </div>
          </div>
          <div className="user-avatar" style={{width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Typography variant="body" className="font-semibold" color="brand">JD</Typography>
          </div>
        </div>
        
        <div className="stats-counter">
          <div className="stats-counter__icon">
            <Leaf size={24} color="white" />
          </div>
          <div>
            <Typography variant="h3" style={{color: 'white', marginBottom: 2}}>142 kg</Typography>
            <Typography variant="caption" style={{color: 'rgba(255,255,255,0.9)'}}>Food Waste Saved in your area!</Typography>
          </div>
        </div>
      </header>

      <main className="content">
        <section>
          <Typography variant="h4" className="section-title">Categories</Typography>
          <div className="categories-scroll">
            {categories.map((cat) => (
              <FoodCategoryIcon 
                key={cat.id}
                category={cat.type}
                label={cat.label}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="section-header">
            <Typography variant="h4">Surplus Near You</Typography>
            <Typography variant="caption" color="brand" className="cursor-pointer font-medium">See All</Typography>
          </div>
          
          <div className="product-grid">
            {products.map(product => (
              <Card key={product.id} interactive padding="none" className="product-card">
                <div 
                  className="product-card__image"
                  style={{ backgroundImage: `url(${product.image})` }}
                >
                  <div className="deal-card__badge">Save {(100 - (parseFloat(product.discountedPrice.slice(1)) / parseFloat(product.originalPrice.slice(1)) * 100)).toFixed(0)}%</div>
                </div>
                
                <div className="product-card__content">
                  <Typography variant="body" className="font-semibold" style={{marginBottom: 4, lineHeight: 1.2}}>
                    {product.name}
                  </Typography>
                  
                  <div className="product-card__merchant">
                    <Store size={12} className="text-muted" />
                    <Typography variant="caption" color="secondary">{product.merchant}</Typography>
                  </div>
                  
                  <div className="product-card__price">
                    <span className="price-discounted">{product.discountedPrice}</span>
                    <span className="price-original">{product.originalPrice}</span>
                  </div>
                  
                  <Button size="sm" fullWidth>Save Surplus</Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};
