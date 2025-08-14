import React from 'react';
import Svg, { Path, ClipPath, Defs, Rect, G } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface SnorcllingIconProps extends SvgProps {
    color?: string;
    strokeWidth?: number;
    size?: number | { width: number; height: number };
}

export const Snorclling = ({
    color = '#F68924',
    strokeWidth = 2,
    size = { width: 25, height: 24 },
    ...props
}: SnorcllingIconProps) => {
    const width = typeof size === 'number' ? size : size.width;
    const height = typeof size === 'number' ? size : size.height;

    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 25 24"
            fill="none"
            {...props}
        >
            <G clipPath="url(#clip0_7446_52967)">
                <Path
                    d="M2.5 20C2.72717 20.3165 3.02797 20.573 3.37642 20.7472C3.72488 20.9214 4.1105 21.0082 4.5 21C4.8895 21.0082 5.27512 20.9214 5.62358 20.7472C5.97203 20.573 6.27283 20.3165 6.5 20C6.72717 19.6835 7.02797 19.4271 7.37642 19.2529C7.72488 19.0787 8.1105 18.9919 8.5 19C8.8895 18.9919 9.27512 19.0787 9.62358 19.2529C9.97203 19.4271 10.2728 19.6835 10.5 20C10.7272 20.3165 11.028 20.573 11.3764 20.7472C11.7249 20.9214 12.1105 21.0082 12.5 21C12.8895 21.0082 13.2751 20.9214 13.6236 20.7472C13.972 20.573 14.2728 20.3165 14.5 20C14.7272 19.6835 15.028 19.4271 15.3764 19.2529C15.7249 19.0787 16.1105 18.9919 16.5 19C16.8895 18.9919 17.2751 19.0787 17.6236 19.2529C17.972 19.4271 18.2728 19.6835 18.5 20C18.7272 20.3165 19.028 20.573 19.3764 20.7472C19.7249 20.9214 20.1105 21.0082 20.5 21C20.8895 21.0082 21.2751 20.9214 21.6236 20.7472C21.972 20.573 22.2728 20.3165 22.5 20"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d="M2.5 16C2.72717 16.3165 3.02797 16.573 3.37642 16.7472C3.72488 16.9214 4.1105 17.0082 4.5 17C4.8895 17.0082 5.27512 16.9214 5.62358 16.7472C5.97203 16.573 6.27283 16.3165 6.5 16C6.72717 15.6835 7.02797 15.4271 7.37642 15.2529C7.72488 15.0787 8.1105 14.9919 8.5 15C8.8895 14.9919 9.27512 15.0787 9.62358 15.2529C9.97203 15.4271 10.2728 15.6835 10.5 16C10.7272 16.3165 11.028 16.573 11.3764 16.7472C11.7249 16.9214 12.1105 17.0082 12.5 17C12.8895 17.0082 13.2751 16.9214 13.6236 16.7472C13.972 16.573 14.2728 16.3165 14.5 16C14.7272 15.6835 15.028 15.4271 15.3764 15.2529C15.7249 15.0787 16.1105 14.9919 16.5 15C16.8895 14.9919 17.2751 15.0787 17.6236 15.2529C17.972 15.4271 18.2728 15.6835 18.5 16C18.7272 16.3165 19.028 16.573 19.3764 16.7472C19.7249 16.9214 20.1105 17.0082 20.5 17C20.8895 17.0082 21.2751 16.9214 21.6236 16.7472C21.972 16.573 22.2728 16.3165 22.5 16"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d="M15.5 12V4.5C15.5 4.10218 15.658 3.72064 15.9393 3.43934C16.2206 3.15804 16.6022 3 17 3C17.3978 3 17.7794 3.15804 18.0607 3.43934C18.342 3.72064 18.5 4.10218 18.5 4.5"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d="M9.5 12V4.5C9.5 4.10218 9.34196 3.72064 9.06066 3.43934C8.77936 3.15804 8.39782 3 8 3C7.60218 3 7.22064 3.15804 6.93934 3.43934C6.65804 3.72064 6.5 4.10218 6.5 4.5"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d="M15.5 5H9.5"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <Path
                    d="M9.5 10H15.5"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </G>
            <Defs>
                <ClipPath id="clip0_7446_52967">
                    <Rect width="24" height="24" fill="white" x="0.5" />
                </ClipPath>
            </Defs>
        </Svg>
    );
};