import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ShareIconProps extends SvgProps {
    color?: string;
    strokeWidth?: number;
    size?: number | { width: number; height: number };
}

export const ShareIcon = ({
    color = 'white',
    strokeWidth = 1.5,
    size = { width: 18, height: 20 },
    ...props
}: ShareIconProps) => {
    const width = typeof size === 'number' ? size : size.width;
    const height = typeof size === 'number' ? size : size.height;

    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 18 20"
            fill="none"
            {...props}
        >
            <Path
                d="M6.15833 11.2582L11.85 14.5748M11.8417 5.42484L6.15833 8.7415M16.5 4.1665C16.5 5.54722 15.3807 6.6665 14 6.6665C12.6193 6.6665 11.5 5.54722 11.5 4.1665C11.5 2.78579 12.6193 1.6665 14 1.6665C15.3807 1.6665 16.5 2.78579 16.5 4.1665ZM6.5 9.99984C6.5 11.3805 5.38071 12.4998 4 12.4998C2.61929 12.4998 1.5 11.3805 1.5 9.99984C1.5 8.61913 2.61929 7.49984 4 7.49984C5.38071 7.49984 6.5 8.61913 6.5 9.99984ZM16.5 15.8332C16.5 17.2139 15.3807 18.3332 14 18.3332C12.6193 18.3332 11.5 17.2139 11.5 15.8332C11.5 14.4525 12.6193 13.3332 14 13.3332C15.3807 13.3332 16.5 14.4525 16.5 15.8332Z"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};