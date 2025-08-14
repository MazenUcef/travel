import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface LockIconProps extends SvgProps {
    backgroundColor?: string;
    lockColor?: string;
    accentColor?: string;
}

export const LockIcon = ({
    backgroundColor = '#EAEEF6',
    lockColor = '#2F51A1',
    accentColor = '#F68924',
    ...props
}: LockIconProps) => (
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
            d="M17.9999 22.4584C18.7501 22.4584 19.3583 21.8502 19.3583 21.1C19.3583 20.3498 18.7501 19.7417 17.9999 19.7417C17.2497 19.7417 16.6416 20.3498 16.6416 21.1C16.6416 21.8502 17.2497 22.4584 17.9999 22.4584Z"
            fill={accentColor}
        />
        <Path
            d="M21.8753 15.8667H14.1253C10.7087 15.8667 9.66699 16.9084 9.66699 20.325V21.875C9.66699 25.2917 10.7087 26.3334 14.1253 26.3334H21.8753C25.292 26.3334 26.3337 25.2917 26.3337 21.875V20.325C26.3337 16.9084 25.292 15.8667 21.8753 15.8667ZM18.0003 23.6167C16.6087 23.6167 15.4837 22.4834 15.4837 21.1C15.4837 19.7167 16.6087 18.5834 18.0003 18.5834C19.392 18.5834 20.517 19.7167 20.517 21.1C20.517 22.4834 19.392 23.6167 18.0003 23.6167Z"
            fill={lockColor}
        />
        <Path
            d="M13.9333 15.8748V14.8998C13.9333 12.4582 14.6249 10.8332 17.9999 10.8332C21.3749 10.8332 22.0666 12.4582 22.0666 14.8998V15.8748C22.4916 15.8832 22.8749 15.8998 23.2333 15.9498V14.8998C23.2333 12.6498 22.6916 9.6665 17.9999 9.6665C13.3083 9.6665 12.7666 12.6498 12.7666 14.8998V15.9415C13.1166 15.8998 13.5083 15.8748 13.9333 15.8748Z"
            fill={accentColor}
        />
    </Svg>
);