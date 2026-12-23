import { SVGProps } from 'react';
import { CropId } from '../data/farmData';

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function CropIconSvg({ cropId, size = 32, ...props }: IconProps & { cropId: CropId }) {
  const base = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    ...props,
  };

  switch (cropId) {
    case 'soybeans':
      return (
        <svg {...base}>
          <path d="M16 28V12" />
          <path d="M16 14C16 8.5 21 5 26 5c0 5-3.5 9-10 9Z" />
          <path d="M16 18c0-5-4.5-8-10-8 0 5 3.5 8 10 8Z" />
          <circle cx="11.5" cy="23" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="20.5" cy="22" r="1.5" fill="currentColor" stroke="none" />
          <path d="M16 24c-2.5 0-4.5-1-5.5-2.5" />
          <path d="M16 23c2.5 0 4.5-1 5.5-2.5" />
        </svg>
      );
    case 'corn':
      return (
        <svg {...base}>
          <path d="M16 5c3.5 0 5.5 4.2 5.5 9.8 0 4.2-1.8 7.8-5.5 9.2-3.7-1.4-5.5-5-5.5-9.2C10.5 9.2 12.5 5 16 5Z" />
          <path d="M13 9.5h6M12 13.5h8M12.5 17.5h7" />
          <path d="M16 5.5v18" />
          <path d="M10.5 16C7.5 17.5 6 21 6.5 25c3.2-.5 6-2 9.5-1" />
          <path d="M21.5 16c3 1.5 4.5 5 4 9-3.2-.5-6-2-9.5-1" />
          <path d="M16 24v4" />
        </svg>
      );
    case 'wheat':
      return (
        <svg {...base}>
          <path d="M16 28V6" />
          <path d="M16 7c-2.5-1.5-4.5-1-5.5 1 1 2 3 2.5 5.5 1" />
          <path d="M16 7c2.5-1.5 4.5-1 5.5 1-1 2-3 2.5-5.5 1" />
          <path d="M16 12.5c-2.8-1.5-5-1-6 1 1 2.2 3.2 2.8 6 1" />
          <path d="M16 12.5c2.8-1.5 5-1 6 1-1 2.2-3.2 2.8-6 1" />
          <path d="M16 18c-2.8-1.5-5-1-6 1 1 2.2 3.2 2.8 6 1" />
          <path d="M16 18c2.8-1.5 5-1 6 1-1 2.2-3.2 2.8-6 1" />
          <path d="M16 6l-1.5-2.5M16 6l1.5-2.5" />
        </svg>
      );
    case 'hay':
      return (
        <svg {...base}>
          <circle cx="16" cy="16" r="9.5" />
          <path d="M16 16m-5.5 0a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0" />
          <path d="M16 16m-1.8 0a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0" />
          <path d="M6.5 25.5h19" />
          <path d="M9 9.5l2 1.5M23 11l-2 1M11 22l1.5-1.5" />
        </svg>
      );
    case 'barley':
      return (
        <svg {...base}>
          <path d="M16 28V8" />
          <path d="M16 10c-2-2-2-4.5 0-6 2 1.5 2 4 0 6Z" />
          <path d="M16 14.5c-3-1-4.8-2.8-5-5.5 2.6.2 4.4 2 5 5.5Z" />
          <path d="M16 14.5c3-1 4.8-2.8 5-5.5-2.6.2-4.4 2-5 5.5Z" />
          <path d="M16 20.5c-3-1-4.8-2.8-5-5.5 2.6.2 4.4 2 5 5.5Z" />
          <path d="M16 20.5c3-1 4.8-2.8 5-5.5-2.6.2-4.4 2-5 5.5Z" />
          <path d="M11 6.5L8.5 3.5M21 6.5L23.5 3.5" />
        </svg>
      );
  }
}

export function SparkleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </svg>
  );
}

export function MapPinIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function MailIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function SoundWaveIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function CompassIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
    </svg>
  );
}
