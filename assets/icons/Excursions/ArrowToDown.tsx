import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const ArrowDownIcon = (props: SvgProps) => (
    <Svg
        width={16}
        height={17}
        viewBox="0 0 16 17"
        fill="none"
        {...props}
    >
        <Path
            d="M13.2807 6.31494L8.93404 10.6616C8.4207 11.1749 7.5807 11.1749 7.06737 10.6616L2.7207 6.31494"
            stroke="#292D32"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default ArrowDownIcon;