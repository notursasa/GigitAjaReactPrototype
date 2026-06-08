import React from 'react';
import { Typography } from '../components/Typography';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { User, Store } from 'lucide-react';
import './RoleSelection.css';

export const RoleSelectionScreen = ({ onSelectRole }) => {
  return (
    <div className="role-selection-container">
      <div className="role-selection-header">
        <Typography variant="h1" className="text-primary" style={{ marginBottom: '8px' }}>
          GigitAja
        </Typography>
        <Typography variant="body" color="secondary">
          Welcome to the Prototype. Please select your view to continue.
        </Typography>
      </div>

      <div className="role-cards">
        <Card interactive padding="normal" className="role-card" onClick={() => onSelectRole('customer')}>
          <div className="role-card__icon-wrapper bg-primary-light">
            <User size={32} className="text-primary" />
          </div>
          <div className="role-card__content">
            <Typography variant="h3">Customer View</Typography>
            <Typography variant="caption" color="secondary">
              Browse surplus food, discover deals, and donate to SOS charity.
            </Typography>
          </div>
          <Button fullWidth className="mt-4" onClick={(e) => { e.stopPropagation(); onSelectRole('customer'); }}>
            Enter as Customer
          </Button>
        </Card>

        <Card interactive padding="normal" className="role-card mt-4" onClick={() => onSelectRole('merchant')}>
          <div className="role-card__icon-wrapper" style={{ backgroundColor: '#FFF3E0' }}>
            <Store size={32} style={{ color: '#E65100' }} />
          </div>
          <div className="role-card__content">
            <Typography variant="h3">Merchant View</Typography>
            <Typography variant="caption" color="secondary">
              Manage inventory, set surplus discounts, and track revenue.
            </Typography>
          </div>
          <Button fullWidth variant="outline" className="mt-4" onClick={(e) => { e.stopPropagation(); onSelectRole('merchant'); }}>
            Enter as Merchant
          </Button>
        </Card>
      </div>
    </div>
  );
};
