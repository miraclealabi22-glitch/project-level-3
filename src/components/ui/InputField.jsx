import React from 'react';

const InputField = ({ label, type = 'text', placeholder, className = '', ...props }) => {
  return (
    <div className={`mb-3 ${className}`}>
      {label && <label className="form-label fw-medium text-muted">{label}</label>}
      <input 
        type={type} 
        className="form-control p-3 rounded-3 bg-light border-0" 
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
};

export default InputField;
