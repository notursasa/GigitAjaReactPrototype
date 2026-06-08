import React from 'react';
import './Card.css';

export const Card = ({ 
  children, 
  className = '', 
  padding = 'normal', // normal, none
  interactive = false,
  onClick
}) => {
  return (
    <div 
      className={`card card--padding-${padding} ${interactive ? 'card--interactive' : ''} ${className}`}
      onClick={interactive ? onClick : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
    >
      {children}
    </div>
  );
};
