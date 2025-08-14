import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface LocationExcursionsIconProps extends SvgProps {
    color?: string;
    strokeWidth?: number;
    size?: number;
}

export const LocationExcursionsIcon = ({
    color = '#F68924',
    strokeWidth = 1.5,
    size = 16,
    ...props
}: LocationExcursionsIconProps) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        {...props}
    >
        <Path
            d="M7.99992 8.95321C9.14867 8.95321 10.0799 8.02197 10.0799 6.87321C10.0799 5.72446 9.14867 4.79321 7.99992 4.79321C6.85117 4.79321 5.91992 5.72446 5.91992 6.87321C5.91992 8.02197 6.85117 8.95321 7.99992 8.95321Z"
            stroke={color}
            strokeWidth={strokeWidth}
        />
        <Path
            d="M2.41379 5.65992C3.72712 -0.113413 12.2805 -0.106746 13.5871 5.66659C14.3538 9.05325 12.2471 11.9199 10.4005 13.6933C9.06046 14.9866 6.94046 14.9866 5.59379 13.6933C3.75379 11.9199 1.64712 9.04659 2.41379 5.65992Z"
            stroke={color}
            strokeWidth={strokeWidth}
        />
    </Svg>
);