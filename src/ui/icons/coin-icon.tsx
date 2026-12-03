import React from 'react';

/**
 * 코인 아이콘 (2026-12-03 도토리 → 코인 통일). 동전 두 개가 위아래로 겹친 모양(1.3.1).
 * stroke 는 currentColor 를 따른다.
 */
export function CoinIcon({
  size = 24,
  strokeWidth = 1.7,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* 뒤 동전(오른쪽 위) — 앞 동전에 가려지지 않는 부분만 */}
      <path d="M9 7.5A6.5 6.5 0 1 1 15 16.5" />
      {/* 앞 동전(왼쪽 아래) */}
      <circle cx="9" cy="14" r="6.5" />
      <circle cx="9" cy="14" r="3" />
    </svg>
  );
}
