import React from "react";
import Svg, { Path, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

interface PaymentIconProps extends SvgProps {
  color?: string;
  strokeWidth?: number;
  bgColor?: string;
  bgOpacity?: number;
}

export const PaymentIcon = ({
  color = "#2F51A1",
  strokeWidth = 1.5,
  bgColor = "#E7F7F5",
  bgOpacity = 0.5,
  ...props
}: PaymentIconProps) => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none" {...props}>
    <Rect
      width={36}
      height={36}
      rx={6}
      fill={bgColor}
      fillOpacity={bgOpacity}
    />

    <Path
      d="M8 14.5049H28"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M12 22.5049H14"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M16.5 22.5049H20.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M12.44 9.50488H23.55C27.11 9.50488 28 10.3849 28 13.8949V22.1049C28 25.6149 27.11 26.4949 23.56 26.4949H12.44C8.89 26.5049 8 25.6249 8 22.1149V13.8949C8 10.3849 8.89 9.50488 12.44 9.50488Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
