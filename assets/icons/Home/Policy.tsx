import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface PolicyProps extends SvgProps {
    backgroundColor?: string;
    documentColor?: string;
    ribbonColor?: string;
}

export const Policy = ({
    backgroundColor = '#EAEEF6',
    documentColor = '#2F51A1',
    ribbonColor = '#F68924',
    ...props
}: PolicyProps) => (
    <Svg
        width={36}
        height={36}
        viewBox="0 0 36 36"
        fill="none"
        {...props}
    >
        <Rect
            width={36}
            height={36}
            rx={8}
            fill={backgroundColor}
        />
        <Path
            d="M23.2747 12.7248L13.4914 22.5082C13.1247 22.8748 12.5081 22.8248 12.2081 22.3915C11.1747 20.8832 10.5664 19.0998 10.5664 17.2665V13.6082C10.5664 12.9248 11.0831 12.1498 11.7164 11.8915L16.3581 9.9915C17.4081 9.55817 18.5747 9.55817 19.6247 9.9915L22.9997 11.3665C23.5497 11.5915 23.6914 12.3082 23.2747 12.7248Z"
            fill={documentColor}
        />
        <Path
            d="M24.0587 13.8668C24.6003 13.4085 25.4253 13.8002 25.4253 14.5085V17.2668C25.4253 21.3418 22.467 25.1585 18.4253 26.2752C18.1503 26.3502 17.8503 26.3502 17.567 26.2752C16.3837 25.9418 15.2837 25.3835 14.342 24.6502C13.942 24.3418 13.9003 23.7585 14.2503 23.4002C16.067 21.5418 21.3837 16.1252 24.0587 13.8668Z"
            fill={ribbonColor}
        />
    </Svg>
);