import React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

interface ReviewIconProps extends SvgProps {
  color?: string;
  strokeWidth?: number;
}

export const ReviewsIcon = ({
  color = "#FFFFFF",
  strokeWidth = 1.5,
  ...props
}: ReviewIconProps) => (
  <Svg width={53} height={52} viewBox="0 0 53 52" fill="none" {...props}>
    <Path
      d="M20.5 11V15.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M32.5 11V15.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M19 27.5H31"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M19 33.5H26.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M32.5 13.25C37.495 13.52 40 15.425 40 22.475V31.745C40 37.925 38.5 41.015 31 41.015H22C14.5 41.015 13 37.925 13 31.745V22.475C13 15.425 15.505 13.535 20.5 13.25H32.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
