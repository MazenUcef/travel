import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const CurrencyIcon = (props: SvgProps) => (
    <Svg
        width={121}
        height={120}
        viewBox="0 0 121 120"
        fill="none"
        {...props}
    >
        <Rect x="2.5" y="2" width="116" height="116" rx="58" fill="#EAEEF6" />
        <Rect x="2.5" y="2" width="116" height="116" rx="58" stroke="white" strokeWidth="4" />
        <Path
            d="M50.75 69C53 71.25 57.5 73.5 62 73.5M62 73.5C67.625 73.5 73.25 72.375 73.25 66.75C73.25 61.125 67.7364 60 62 60M62 73.5V60M62 73.5V80.25M62 60C56.375 60 50.75 58.875 50.75 53.25C50.75 47.625 56.375 46.5 62 46.5M62 60V46.5M62 46.5C66.5 46.5 71 48.75 73.25 51M62 46.5V39.75"
            stroke="#2F51A1"
            strokeWidth="4"
        />
    </Svg>
);

export default CurrencyIcon;