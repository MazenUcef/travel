import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const ArrowToUp = (props: SvgProps) => (
    <Svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <Path
            d="M19.9181 15.0501L13.3981 8.53014C12.6281 7.76014 11.3681 7.76014 10.5981 8.53014L4.07812 15.0501"
            stroke="#1F1F1F"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);
 
export default ArrowToUp;