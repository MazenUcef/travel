import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const CloseIcon = (props: SvgProps) => (
    <Svg
        width={36}
        height={36}
        viewBox="0 0 36 36"
        fill="none"
        {...props}
    >
        <Path
            d="M18 33C26.25 33 33 26.25 33 18C33 9.75 26.25 3 18 3C9.75 3 3 9.75 3 18C3 26.25 9.75 33 18 33Z"
            stroke="#717680"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M13.7559 22.2449L22.2459 13.7549"
            stroke="#717680"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M22.2459 22.2449L13.7559 13.7549"
            stroke="#717680"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default CloseIcon;