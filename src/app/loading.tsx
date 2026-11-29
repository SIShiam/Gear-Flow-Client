import React from 'react';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Loading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <LoadingSpinner size="lg" label="Preparing GearFlow..." />
    </div>
  );
}
