import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ProfileIconProps extends SvgProps {
    color?: string;
}

const ProfileIcon = ({ color = '#7A7A7A', ...props }: ProfileIconProps) => (
    <Svg
        width={25}
        height={24}
        viewBox="0 0 25 24"
        fill="none"
        {...props}
    >
        <Path
            d="M12.7855 10.87C12.6855 10.86 12.5655 10.86 12.4555 10.87C10.0755 10.79 8.18555 8.84 8.18555 6.44C8.18555 3.99 10.1655 2 12.6255 2C15.0755 2 17.0655 3.99 17.0655 6.44C17.0555 8.84 15.1655 10.79 12.7855 10.87Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M7.7857 14.56C5.3657 16.18 5.3657 18.82 7.7857 20.43C10.5357 22.27 15.0457 22.27 17.7957 20.43C20.2157 18.81 20.2157 16.17 17.7957 14.56C15.0557 12.73 10.5457 12.73 7.7857 14.56Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default ProfileIcon;