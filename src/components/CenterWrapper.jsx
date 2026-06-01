import React from 'react';

const CenterWrapper = ({ children, style = {}, className = '' }) => {
  return (
    <div
      className={className}
      style={{
        maxWidth: '1150px',
        margin: '0 auto',
        padding: '0 20px',
        width: '100%',
        ...style
      }}
    >
      {children}
    </div>
  );
};

export default CenterWrapper;
