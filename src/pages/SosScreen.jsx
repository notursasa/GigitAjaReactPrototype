import React from 'react';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Heart, Truck, MapPin, Map } from 'lucide-react';
import './SosScreen.css';

export const SosScreen = () => {
  return (
    <>
      <header className="header header--sos">
        <Typography variant="h2" style={{color: 'var(--color-primary)'}}>
          SOS Food Charity
        </Typography>
        <Typography variant="body" color="secondary">
          Share your surplus, share the love. Choose how you'd like to donate your extra food today.
        </Typography>

        <div className="impact-card">
          <div className="impact-card__icon">
            <Heart fill="white" color="white" size={24} />
          </div>
          <div className="impact-card__content">
            <Typography variant="h2" style={{color: 'white', lineHeight: 1.1}}>2,400</Typography>
            <Typography variant="caption" style={{color: 'rgba(255,255,255,0.9)'}}>Total meals donated this month</Typography>
          </div>
        </div>
      </header>

      <main className="content">
        <Typography variant="h4" className="section-title">Logistics Options</Typography>

        <div className="sos-options">
          {/* Option 1: Courier */}
          <Card interactive className="sos-card" padding="normal">
            <div className="sos-card__header">
              <div className="sos-card__icon-wrapper bg-primary-light">
                <Truck size={24} className="text-primary" />
              </div>
              <div style={{flex: 1}}>
                <Typography variant="h3">Schedule Courier Pickup</Typography>
                <Typography variant="caption" color="secondary">We'll come to your doorstep.</Typography>
              </div>
            </div>
            <Button fullWidth className="mt-4">Schedule Pickup</Button>
          </Card>

          {/* Option 2: Drop-off */}
          <Card interactive className="sos-card" padding="normal">
            <div className="sos-card__header">
              <div className="sos-card__icon-wrapper bg-primary-light">
                <MapPin size={24} className="text-primary" />
              </div>
              <div style={{flex: 1}}>
                <Typography variant="h3">Drop-off at Community Hub</Typography>
                <Typography variant="caption" color="secondary">Bring it to our nearest hub.</Typography>
              </div>
            </div>
            
            <div className="embedded-map">
              <div className="embedded-map__overlay">
                <MapPin fill="var(--color-primary)" color="white" size={32} />
                <Typography variant="caption" style={{color: 'var(--color-primary)', fontWeight: 600, backgroundColor: 'white', padding: '2px 8px', borderRadius: '12px', marginTop: 4}}>
                  Hub Central
                </Typography>
              </div>
            </div>
            
            <Button fullWidth variant="outline" className="mt-4">Get Directions</Button>
          </Card>
        </div>
      </main>
    </>
  );
};
