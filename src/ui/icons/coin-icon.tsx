import React from 'react';

/**
 * 코인 아이콘 (2026-12-03 도토리 → 코인 통일). 동전 테두리 + 안쪽 원 + C.
 * stroke 는 currentColor 를 따른다.
 */
export function CoinIcon({
  size = 24,
  strokeWidth = 1.7,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="6.2" strokeOpacity="0.45" />
      <path d="M14.2 9.6a3 3 0 1 0 0 4.8" />
    </svg>
  );
}
