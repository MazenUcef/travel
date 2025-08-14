import React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

interface ArrowToRightIconProps extends SvgProps {
  color?: string;
}

export const ArrowToRightIcon = ({
  color = "#1E1E1E",
  ...props
}: ArrowToRightIconProps) => (
  <Svg width={9} height={16} viewBox="0 0 9 16" fill="none" {...props}>
    {/* Arrow path */}
    <Path
      d="M0.999999 1L8 8L1 15"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
