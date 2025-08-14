import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ArrowRightBlueProps extends SvgProps {
    color?: string;
    strokeWidth?: number;
}

export const ArrowRightBlue = ({
    color = '#2F51A1',
    strokeWidth = 1.5,
    ...props
}: ArrowRightBlueProps) => (
    <Svg
        width={16}
        height={17}
        viewBox="0 0 16 17"
        fill="none"
        {...props}
    >
        <Path
            d="M9.62012 4.45312L13.6668 8.49979L9.62012 12.5465"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeMiterlimit={10}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M2.33301 8.5H13.553"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeMiterlimit={10}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);