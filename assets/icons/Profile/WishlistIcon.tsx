import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface WishIconProps extends SvgProps {
    color?: string;
    strokeWidth?: number;
}

export const WishlistIcon = ({
    color = '#FFFFFF',
    strokeWidth = 1.5,
    ...props
}: WishIconProps) => (
    <Svg
        width={53}
        height={52}
        viewBox="0 0 53 52"
        fill="none"
        {...props}
    >
        <Path
            d="M22 41H31C38.5 41 41.5 38 41.5 30.5V21.5C41.5 14 38.5 11 31 11H22C14.5 11 11.5 14 11.5 21.5V30.5C11.5 38 14.5 41 22 41Z"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M27.016 33.3418C26.7327 33.4418 26.266 33.4418 25.9827 33.3418C23.566 32.5168 18.166 29.0752 18.166 23.2418C18.166 20.6668 20.241 18.5835 22.7993 18.5835C24.316 18.5835 25.6577 19.3168 26.4993 20.4502C27.341 19.3168 28.691 18.5835 30.1993 18.5835C32.7577 18.5835 34.8327 20.6668 34.8327 23.2418C34.8327 29.0752 29.4327 32.5168 27.016 33.3418Z"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);