import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ToRightArrowIconProps extends SvgProps {
  color?: string;
  strokeWidth?: number;
  size?: number | { width: number; height: number };
}

export const ToLeftArrowIcon = ({
  color = 'white',
  strokeWidth = 2,
  size = { width: 10, height: 16 },
  ...props
}: ToRightArrowIconProps) => {
  // Handle size prop - can be either a number or {width, height} object
  const width = typeof size === 'number' ? size : size.width;
  const height = typeof size === 'number' ? size : size.height;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 10 16"
      fill="none"
      {...props}
    >
      <Path
        d="M9 15L1 8L9 1"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};