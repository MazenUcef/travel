import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ExcursionsIconProps extends SvgProps {
    color?: string;
}

const ExcursionsIcon = ({ color = '#7A7A7A', ...props }: ExcursionsIconProps) => (
    <Svg
        width={25}
        height={24}
        viewBox="0 0 25 24"
        fill="none"
        {...props}
    >
        <Path
            d="M20.125 12.5C20.125 11.12 21.245 10 22.625 10V9C22.625 5 21.625 4 17.625 4H7.625C3.625 4 2.625 5 2.625 9V9.5C4.005 9.5 5.125 10.62 5.125 12C5.125 13.38 4.005 14.5 2.625 14.5V15C2.625 19 3.625 20 7.625 20H17.625C21.625 20 22.625 19 22.625 15C21.245 15 20.125 13.88 20.125 12.5Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M10.625 4L10.625 20"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="5 5"
        />
    </Svg>
);

export default ExcursionsIcon;