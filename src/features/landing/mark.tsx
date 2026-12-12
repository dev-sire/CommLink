// A hash sign: the symbol for a channel.
export const Mark = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#ffffff" />
        <path
            d="M13 8 11 24M21 8 19 24M7.5 13h18M6.5 19h18"
            fill="none"
            stroke="#001a6e"
            strokeWidth="2.4"
            strokeLinecap="round"
        />
    </svg>
);
