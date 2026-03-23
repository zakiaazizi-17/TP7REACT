import React from 'react';

const withLogging = (WrappedComponent) => {
  const EnhancedComponent = (props) => {
    console.info('[withLogging] Props reçues :', props);
    return <WrappedComponent {...props} />;
  };

  EnhancedComponent.displayName = `withLogging(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`;

  return EnhancedComponent;
};

export default withLogging;