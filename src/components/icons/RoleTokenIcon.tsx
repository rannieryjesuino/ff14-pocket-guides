import React from 'react';
import type { RoleFilter } from '../../types/domain';

interface RoleTokenIconProps {
  role: RoleFilter;
  size?: number;
  label?: string;
}

/**
 * Standardized role token emblem matching docs/ux-guidelines.md:
 * - Tank: Blue Shield (T1, T2)
 * - Healer: Green Circle (H1, H2)
 * - DPS: Red Diamond (D1, D2)
 * - All: Combined tri-role glyph
 */
export const RoleTokenIcon: React.FC<RoleTokenIconProps> = ({
  role,
  size = 16,
  label,
}) => {
  if (role === 'tank') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden={!label}
        aria-label={label}
        style={{ flexShrink: 0 }}
      >
        <path
          d="M10 1.8L17 4.6V9.7C17 13.9 14 16.9 10 18.4C6 16.9 3 13.9 3 9.7V4.6L10 1.8Z"
          fill="#2563eb"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="10"
          y="12.6"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="7.6"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          T
        </text>
      </svg>
    );
  }

  if (role === 'healer') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden={!label}
        aria-label={label}
        style={{ flexShrink: 0 }}
      >
        <circle cx="10" cy="10" r="8" fill="#16a34a" stroke="#86efac" strokeWidth="1.5" />
        <text
          x="10"
          y="12.7"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="7.6"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          H
        </text>
      </svg>
    );
  }

  if (role === 'dps') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden={!label}
        aria-label={label}
        style={{ flexShrink: 0 }}
      >
        <polygon
          points="10,1.6 18.4,10 10,18.4 1.6,10"
          fill="#dc2626"
          stroke="#fca5a5"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="10"
          y="12.6"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="7.5"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          D
        </text>
      </svg>
    );
  }

  // All roles mini triad (shield + circle + diamond)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden={!label}
      aria-label={label}
      style={{ flexShrink: 0 }}
    >
      <path d="M5.5 3.5L9 5V8.2C9 10.6 7.4 12.2 5.5 13C3.6 12.2 2 10.6 2 8.2V5L5.5 3.5Z" fill="#3b82f6" />
      <circle cx="14.2" cy="6.6" r="3.4" fill="#22c55e" />
      <polygon points="10,10.8 14,14.8 10,18.8 6,14.8" fill="#ef4444" />
    </svg>
  );
};
