import React from "react";

const CourierManIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 64,
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
  >
    <path d="M256 32c-22 0-40 18-40 40s18 40 40 40 40-18 40-40-18-40-40-40zm-55 122l-33 66 31 16 21-42 22 12-46 96-74-36-18 36 98 48c6 3 13 3 19-0s10-8 13-14l40-82 54 28v72h40v-88c0-12-6-22-16-28l-76-40c-6-3-13-3-19 0-6 2-10 7-13 12l-6 12-38-20 14-28-33-16z" />
  </svg>
);

export default CourierManIcon;
