import React from "react";
import Svg, { Path, Rect } from "react-native-svg";
import type { SvgProps } from "react-native-svg";

interface BillIconProps extends SvgProps {
  color?: string;
  strokeWidth?: number;
  bgColor?: string;
}

export const BillIcon = ({
  color = "#2F51A1",
  strokeWidth = 1.5,
  bgColor = "#F9F9F9",
  ...props
}: BillIconProps) => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none" {...props}>

    <Rect width={36} height={36} rx={6} fill={bgColor} />


    <Path
      d="M18 11.9399V15.2699"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
    />


    <Path
      d="M18.0209 7.5C14.3409 7.5 11.3609 10.48 11.3609 14.16V16.26C11.3609 16.94 11.0809 17.96 10.7309 18.54L9.46087 20.66C8.68087 21.97 9.22087 23.43 10.6609 23.91C15.4409 25.5 20.6109 25.5 25.3909 23.91C26.7409 23.46 27.3209 21.88 26.5909 20.66L25.3209 18.54C24.9709 17.96 24.6909 16.93 24.6909 16.26V14.16C24.6809 10.5 21.6809 7.5 18.0209 7.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
      strokeLinecap="round"
    />


    <Path
      d="M21.3299 24.3198C21.3299 26.1498 19.8299 27.6498 17.9999 27.6498C17.0899 27.6498 16.2499 27.2698 15.6499 26.6698C15.0499 26.0698 14.6699 25.2298 14.6699 24.3198"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeMiterlimit={10}
    />
  </Svg>
);
