import React from "react";
import Svg, { Path, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

interface CurrencyIconProps extends SvgProps {
  color?: string;
  strokeWidth?: number;
  bgColor?: string;
  bgOpacity?: number;
}

export const CurrencyIcon = ({
  color = "#2F51A1",
  strokeWidth = 1.5,
  bgColor = "#E7F7F5",
  bgOpacity = 0.5,
  ...props
}: CurrencyIconProps) => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none" {...props}>
    <Rect
      width={36}
      height={36}
      rx={6}
      fill={bgColor}
      fillOpacity={bgOpacity}
    />


    <Path
      d="M14.6719 20.3298C14.6719 21.6198 15.6619 22.6598 16.8919 22.6598H19.4019C20.4719 22.6598 21.3419 21.7498 21.3419 20.6298C21.3419 19.4098 20.8119 18.9798 20.0219 18.6998L15.9919 17.2998C15.2019 17.0198 14.6719 16.5898 14.6719 15.3698C14.6719 14.2498 15.5419 13.3398 16.6119 13.3398H19.1219C20.3519 13.3398 21.3419 14.3798 21.3419 15.6698"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M18 12V24"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />


    <Path
      d="M18 28C23.5228 28 28 23.5228 28 18C28 12.4772 23.5228 8 18 8C12.4772 8 8 12.4772 8 18C8 23.5228 12.4772 28 18 28Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
