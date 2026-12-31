import React from 'react';
import { BRAND } from '../config/siteConfig';

interface BrandLogoProps {
  sizeClass?: string;
  className?: string;
}

/**
 * Renders the exact official Moon Walk Cafe logo with preserved aspect ratio
 * (`object-contain`, zero distortion, zero redesign).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  sizeClass = 'h-11',
  className = '',
}) => (
  <img
    src={BRAND.logoPath}
    alt={`${BRAND.name} official logo`}
    className={`${sizeClass} w-auto max-w-full object-contain select-none ${className}`}
    draggable={false}
  />
);
