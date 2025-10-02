import React from "react";

const PhoneCallIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 64,
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
  >
    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.36 11.36 0 003.58.57 1 1 0 011 1v3.5a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.2 2.48.57 3.58a1 1 0 01-.27 1.11l-2.2 2.2z" />
  </svg>
);

export default PhoneCallIcon;
