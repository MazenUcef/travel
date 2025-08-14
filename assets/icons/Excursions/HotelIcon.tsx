import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

// Extend SvgProps to include an optional strokeColor prop
interface HotelIconProps extends SvgProps {
  strokeColor?: string;
}

const HotelIcon = ({ strokeColor = '#F68924', ...props }: HotelIconProps) => (
  <Svg
    width={24}
    height={25}
    viewBox="0 0 24 25"
    fill="none"
    {...props}
  >
    <Path
      d="M1 22.3481H23"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M19.7793 22.358V17.8979"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M19.7996 11.2383C18.5796 11.2383 17.5996 12.2183 17.5996 13.4383V15.7083C17.5996 16.9283 18.5796 17.9083 19.7996 17.9083C21.0196 17.9083 21.9996 16.9283 21.9996 15.7083V13.4383C21.9996 12.2183 21.0196 11.2383 19.7996 11.2383Z"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2.09961 22.3484V6.37842C2.09961 4.36842 3.09966 3.3584 5.08966 3.3584H11.3196C13.3096 3.3584 14.2996 4.36842 14.2996 6.37842V22.3484"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M5.80078 8.59814H10.7508"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M5.80078 12.3481H10.7508"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.25 22.3481V18.5981"
      stroke={strokeColor}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default HotelIcon;