import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ShoppingCartIconProps extends SvgProps {
    color?: string;
}

const ShoppingCartIcon = ({ color = '#7A7A7A', ...props }: ShoppingCartIconProps) => (
    <Svg
        width={25}
        height={24}
        viewBox="0 0 25 24"
        fill="none"
        {...props}
    >
        <Path
            d="M2.875 2H4.61501C5.69501 2 6.545 2.93 6.455 4L5.625 13.96C5.485 15.59 6.77499 16.99 8.41499 16.99H19.065C20.505 16.99 21.765 15.81 21.875 14.38L22.415 6.88C22.535 5.22 21.275 3.87 19.605 3.87H6.69501"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M17.125 22C17.8154 22 18.375 21.4404 18.375 20.75C18.375 20.0596 17.8154 19.5 17.125 19.5C16.4346 19.5 15.875 20.0596 15.875 20.75C15.875 21.4404 16.4346 22 17.125 22Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M9.125 22C9.81536 22 10.375 21.4404 10.375 20.75C10.375 20.0596 9.81536 19.5 9.125 19.5C8.43464 19.5 7.875 20.0596 7.875 20.75C7.875 21.4404 8.43464 22 9.125 22Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M9.875 8H21.875"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default ShoppingCartIcon;