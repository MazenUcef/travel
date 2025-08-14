import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface BathIconProps extends SvgProps {
    color?: string;
    size?: number | { width: number; height: number };
}

export const BathIcon = ({
    color = '#2F51A1',
    size = { width: 32, height: 33 },
    ...props
}: BathIconProps) => {
    const width = typeof size === 'number' ? size : size.width;
    const height = typeof size === 'number' ? size : size.height;

    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 32 33"
            fill="none"
            {...props}
        >
            <Path
                d="M24.5 2.5C23.393 2.49979 22.3247 2.90766 21.4995 3.64561C20.6742 4.38356 20.15 5.39981 20.027 6.5H18V8.5H24V6.5H22.05C22.1704 5.9061 22.5024 5.37614 22.9843 5.00869C23.4661 4.64125 24.0651 4.46134 24.6696 4.50242C25.2742 4.5435 25.8433 4.80277 26.2711 5.23202C26.6988 5.66127 26.9561 6.23127 26.995 6.836L27 7V16.5H1V18.5H3V23.5C2.99985 24.4731 3.2836 25.4251 3.81647 26.2393C4.34935 27.0536 5.10819 27.6946 6 28.084V30.5H8V28.5H24V30.5H26V28.084C26.8552 27.7106 27.5889 27.1055 28.1181 26.3369C28.6474 25.5684 28.9511 24.6671 28.995 23.735L29 23.5V18.5H31V16.5H29V7C29 5.80653 28.5259 4.66193 27.682 3.81802C26.8381 2.97411 25.6935 2.5 24.5 2.5ZM5.001 18.5H27.001L27 23.5C27.0001 24.2351 26.7303 24.9447 26.2418 25.494C25.7533 26.0434 25.0801 26.3942 24.35 26.48L24.176 26.495L24 26.5H8C7.23479 26.5 6.49849 26.2077 5.94174 25.6827C5.38499 25.1578 5.04989 24.4399 5.005 23.676L5 23.5L5.001 18.5Z"
                fill={color}
            />
        </Svg>
    );
};