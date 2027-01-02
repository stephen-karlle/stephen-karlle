import type { LogoProps } from "../../types/logo.types";

export function KraleLabsLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 148 122" className={className} fill="#f3f4f6">
      <path d="M0 121.5V41H13.5V89.5L96 0H115ZM130 121.5L73.5 65L82.5 56.5L147.5 121.5Z" />
    </svg>
  );
}
