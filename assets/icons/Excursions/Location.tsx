import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface LocationIconProps extends SvgProps {
    backgroundColor?: string;
    iconColor?: string;
    size?: number;
}

export const Location = ({
    backgroundColor = '#F68924',
    iconColor = 'white',
    size = 40,
    ...props
}: LocationIconProps) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 41 40"
        fill="none"
        {...props}
    >
        <Rect
            x="0.5"
            width="40"
            height="40"
            rx="20"
            fill={backgroundColor}
        />
        <Path
            d="M20.5009 21.4299C22.224 21.4299 23.6209 20.0331 23.6209 18.3099C23.6209 16.5868 22.224 15.1899 20.5009 15.1899C18.7777 15.1899 17.3809 16.5868 17.3809 18.3099C17.3809 20.0331 18.7777 21.4299 20.5009 21.4299Z"
            stroke={iconColor}
            strokeWidth="1.5"
        />
        <Path
            d="M12.1197 16.49C14.0897 7.83 26.9197 7.84 28.8797 16.5C30.0297 21.58 26.8697 25.88 24.0997 28.54C22.0897 30.48 18.9097 30.48 16.8897 28.54C14.1297 25.88 10.9697 21.57 12.1197 16.49Z"
            stroke={iconColor}
            strokeWidth="1.5"
        />
    </Svg>
);