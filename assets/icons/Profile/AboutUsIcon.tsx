import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface AboutIconProps extends SvgProps {
    color?: string;
    bgColor?: string;
    bgOpacity?: number;
}

export const AboutIcon = ({
    color = '#2F51A1',
    bgColor = '#E7F7F5',
    bgOpacity = 0.5,
    ...props
}: AboutIconProps) => (
    <Svg
        width={36}
        height={36}
        viewBox="0 0 36 36"
        fill="none"
        {...props}
    >

        <Rect
            width={36}
            height={36}
            rx={6}
            fill={bgColor}
            fillOpacity={bgOpacity}
        />
        

        <Path
            d="M18 28C23.5 28 28 23.5 28 18C28 12.5 23.5 8 18 8C12.5 8 8 12.5 8 18C8 23.5 12.5 28 18 28Z"
            stroke={color}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        

        <Path
            d="M18 14V19"
            stroke={color}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        

        <Path
            d="M17.9941 22H18.0031"
            stroke={color}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);