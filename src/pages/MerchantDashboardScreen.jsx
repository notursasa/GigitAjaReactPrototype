import React from 'react';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Bell, TrendingUp, Package, Plus, MoreVertical, ToggleRight } from 'lucide-react';
import './MerchantDashboard.css';

export const MerchantDashboardScreen = () => {
  const inventoryItems = [
    { id: 1, name: 'Vegan Buddha Bowl', stock: 12, exp: '2 Hrs', discount: '50%', active: true },
    { id: 2, name: 'Assorted Pastries', stock: 8, exp: '4 Hrs', discount: '70%', active: true },
    { id: 3, name: 'Fruit Salad Bowls', stock: 0, exp: 'Expired', discount: '80%', active: false },
  ];

  return (
    <>
      {/* Dashboard Header */}
      <header className="header dashboard-header">
        <div className="header__top">
          <div>
            <Typography variant="h3">Merchant Portal</Typography>
            <Typography variant="caption" color="secondary">Green Earth Cafe</Typography>
          </div>
          
          <div className="notification-bell">
            <Bell size={24} className="text-primary" />
            <span className="notification-badge">2</span>
          </div>
        </div>

        {/* SOS Request Alert */}
        <div className="sos-alert">
          <div className="sos-alert__dot"></div>
          <Typography variant="caption" className="sos-alert__text">
            <strong>1 New SOS Request</strong> from FoodBank Hub
          </Typography>
          <Button size="sm" variant="outline" className="sos-alert__btn">View</Button>
        </div>
      </header>

      <main className="content dashboard-content">
        {/* Summary Cards */}
        <section className="dashboard-summary">
          <Card padding="normal" className="summary-card">
            <div className="summary-card__icon bg-primary-light">
              <TrendingUp size={20} className="text-primary" />
            </div>
            <Typography variant="caption" color="secondary">Today's Revenue</Typography>
            <Typography variant="h2" className="mt-1">$124.50</Typography>
          </Card>
          
          <Card padding="normal" className="summary-card">
            <div className="summary-card__icon" style={{backgroundColor: '#E8F5E9'}}>
              <Package size={20} style={{color: 'var(--color-success)'}} />
            </div>
            <Typography variant="caption" color="secondary">Surplus Sold</Typography>
            <Typography variant="h2" className="mt-1">28 items</Typography>
          </Card>
        </section>

        {/* Inventory Management */}
        <section className="inventory-section">
          <div className="section-header">
            <Typography variant="h4">Inventory Management</Typography>
            <Button size="sm" icon={<Plus size={16} />}>Add</Button>
          </div>

          <div className="inventory-table-container">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Exp</th>
                  <th>Discount</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {inventoryItems.map(item => (
                  <tr key={item.id} className={!item.active ? 'opacity-50' : ''}>
                    <td>
                      <Typography variant="body" className="font-semibold">{item.name}</Typography>
                      <Typography variant="caption" color="secondary">Qty: {item.stock}</Typography>
                    </td>
                    <td>
                      <Typography variant="caption" color={item.active ? 'primary' : 'secondary'} className={item.active ? 'text-primary' : ''}>
                        {item.exp}
                      </Typography>
                    </td>
                    <td>
                      <div className="discount-badge">{item.discount}</div>
                    </td>
                    <td>
                      <ToggleRight 
                        size={24} 
                        color={item.active ? 'var(--color-primary)' : 'var(--color-border)'} 
                        fill={item.active ? 'var(--color-primary-light)' : 'transparent'} 
                      />
                    </td>
                    <td>
                      <MoreVertical size={16} className="text-muted" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
};
