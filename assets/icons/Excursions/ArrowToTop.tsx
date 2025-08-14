import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const ArrowToTopIcon = (props: SvgProps) => (
    <Svg
        width={14}
        height={8}
        viewBox="0 0 14 8"
        fill="none"
        {...props}
    >
        <Path
            d="M1 7.34815L7 1.34814L13 7.34814"
            stroke="#252525"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default ArrowToTopIcon;