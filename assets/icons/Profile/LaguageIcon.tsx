import React from "react";
import Svg, { Path, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

interface LanguageIconProps extends SvgProps {
  color?: string;
  strokeWidth?: number;
  bgColor?: string;
  bgOpacity?: number;
}

export const LanguageIcon = ({
  color = "#2F51A1",
  strokeWidth = 1.5,
  bgColor = "#E7F7F5",
  bgOpacity = 0.5,
  ...props
}: LanguageIconProps) => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none" {...props}>

    <Rect
      width={36}
      height={36}
      rx={6}
      fill={bgColor}
      fillOpacity={bgOpacity}
    />


    <Path
      d="M18 28C23.5228 28 28 23.5228 28 18C28 12.4772 23.5228 8 18 8C12.4772 8 8 12.4772 8 18C8 23.5228 12.4772 28 18 28Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M13.9996 9H14.9996C13.0496 14.84 13.0496 21.16 14.9996 27H13.9996"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <Path
      d="M21 9C22.95 14.84 22.95 21.16 21 27"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />


    <Path
      d="M9 22V21C14.84 22.95 21.16 22.95 27 21V22"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />


    <Path
      d="M9 15.0001C14.84 13.0501 21.16 13.0501 27 15.0001"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
