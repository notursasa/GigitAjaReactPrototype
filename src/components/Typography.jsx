import React from 'react';
import './Typography.css';

export const Typography = ({ 
  variant = 'body', 
  children, 
  className = '', 
  align = 'left',
  color = 'primary' // primary (text), secondary, muted, brand
}) => {
  const Component = 
    variant === 'h1' ? 'h1' :
    variant === 'h2' ? 'h2' :
    variant === 'h3' ? 'h3' :
    variant === 'h4' ? 'h4' :
    variant === 'caption' ? 'span' :
    'p';

  return (
    <Component 
      className={`typography typography--${variant} typography--align-${align} typography--color-${color} ${className}`}
    >
      {children}
    </Component>
  );
};
