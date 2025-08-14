import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface LoveButtonProps extends SvgProps {
    backgroundColor?: string;
    heartColor?: string;
    size?: number;
}

export const LoveButton = ({
    backgroundColor = '#F3F8FE',
    // heartColor = '#EC5655',
    heartColor = 'grey',
    size = 24,
    ...props
}: LoveButtonProps) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <Rect
            width="24"
            height="24"
            rx="12"
            fill={backgroundColor}
        />
        <Path
            d="M15.3601 7.01426C15.0358 6.90544 14.6947 6.85726 14.3532 6.85726C13.6007 6.85185 12.8704 7.10087 12.269 7.56048C12.2202 7.52312 12.1607 7.4901 12.1066 7.45816C12.0524 7.42514 11.955 7.34448 11.8738 7.30117L11.6681 7.20914C11.5598 7.14959 11.4467 7.10628 11.327 7.06785C11.3162 7.05756 11.2999 7.04619 11.2783 7.03591H11.2464C10.9264 6.9271 10.5962 6.86755 10.2551 6.85726H10.1956C10.044 6.85726 9.89298 6.86755 9.74087 6.88975H9.6759C9.5135 6.91086 9.35164 6.94875 9.19465 7.00289C7.17487 7.66387 6.45488 9.85634 7.0666 11.7727C7.41307 12.752 7.9712 13.6404 8.6966 14.3706C9.75169 15.3884 10.9053 16.287 12.1445 17.0557L12.2852 17.1429L12.4205 17.0611C13.6554 16.287 14.8025 15.3884 15.8478 14.3761C16.5781 13.6458 17.1357 12.752 17.4767 11.7727C18.0782 9.85634 17.3582 7.66387 15.3601 7.01426Z"
            fill={heartColor}
        />
    </Svg>
);