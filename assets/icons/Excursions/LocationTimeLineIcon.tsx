import React from 'react';
import Svg, { Path, Rect, G, ClipPath, Defs } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';


interface LocationTimeLineIconProps extends SvgProps {
    color?: string;
    size?: number | { width: number; height: number };
}

export const LocationTimeLineIcon = ({
    color = 'white',
    size = { width: 16, height: 17 },
    ...props
}: LocationTimeLineIconProps) => {
    const width = typeof size === 'number' ? size : size.width;
    const height = typeof size === 'number' ? size : size.height;

    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 16 17"
            fill="none"
            {...props}
        >
            <Defs>
                <ClipPath id="clip0_5286_43865">
                    <Rect width="16" height="15.99" fill="white" transform="translate(0 0.944824)" />
                </ClipPath>
                <ClipPath id="clip1_5286_43865">
                    <Rect width="16" height="16" fill="white" transform="translate(0 0.939941)" />
                </ClipPath>
            </Defs>
            <G clipPath="url(#clip0_5286_43865)">
                <G clipPath="url(#clip1_5286_43865)">
                    <Path
                        d="M7.9718 16.9454L7.50709 16.5471C6.86643 16.0107 1.27246 11.1795 1.27246 7.64563C1.27246 3.9457 4.27187 0.946289 7.9718 0.946289C11.6717 0.946289 14.6711 3.9457 14.6711 7.64563C14.6711 11.1795 9.07718 16.0107 8.43918 16.5498L7.9718 16.9454ZM7.9718 2.39488C5.07327 2.39816 2.72437 4.74707 2.72109 7.6456C2.72109 9.86566 6.16271 13.4122 7.9718 15.0354C9.78093 13.4115 13.2225 9.86298 13.2225 7.6456C13.2192 4.74707 10.8704 2.3982 7.9718 2.39488Z"
                        fill={color}
                    />
                    <Path
                        d="M7.97197 10.3014C6.50534 10.3014 5.31641 9.11242 5.31641 7.6458C5.31641 6.17917 6.50534 4.99023 7.97197 4.99023C9.43859 4.99023 10.6275 6.17917 10.6275 7.6458C10.6275 9.11242 9.43862 10.3014 7.97197 10.3014ZM7.97197 6.31798C7.23866 6.31798 6.64419 6.91245 6.64419 7.64577C6.64419 8.37908 7.23866 8.97355 7.97197 8.97355C8.70528 8.97355 9.29975 8.37908 9.29975 7.64577C9.29975 6.91245 8.70531 6.31798 7.97197 6.31798Z"
                        fill={color}
                    />
                </G>
            </G>
        </Svg>
    );
};