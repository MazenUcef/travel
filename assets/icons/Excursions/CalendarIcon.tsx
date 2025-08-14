import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const CalendarIcon = (props: SvgProps) => (
    <Svg
        width={24}
        height={25}
        viewBox="0 0 24 25"
        fill="none"
        {...props}
    >
        <Path
            d="M8 2.34814V5.34814"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M16 2.34814V5.34814"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M3.5 9.43799H20.5"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M21 8.84814V17.3481C21 20.3481 19.5 22.3481 16 22.3481H8C4.5 22.3481 3 20.3481 3 17.3481V8.84814C3 5.84814 4.5 3.84814 8 3.84814H16C19.5 3.84814 21 5.84814 21 8.84814Z"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M11.9945 14.0483H12.0035"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M8.29529 14.0483H8.30427"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M8.29529 17.0483H8.30427"
            stroke="#F68924"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default CalendarIcon;