import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface RatingStarProps extends SvgProps {
    color?: string;
    size?: number;
}

export const RatingStar = ({
    color = '#F8D675',
    size = 12,
    ...props
}: RatingStarProps) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 12 12"
        fill="none"
        {...props}
    >
        <Path
            d="M6 9.83333L2 11.8333L3 7.83333L0 4.5L4.33333 4.16667L6 0.5L7.66667 4.16667L12 4.5L9 7.83333L10 11.8333L6 9.83333Z"
            fill={color}
        />
    </Svg>
);