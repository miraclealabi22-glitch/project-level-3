import React from 'react';
import Loader from '../components/ui/Loader';

const LoadingScreen = () => {
  return (
    <div className="d-flex min-vh-100 align-items-center justify-content-center bg-white">
      <Loader text="Loading Pollify..." />
    </div>
  );
};

export default LoadingScreen;
