import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

const PersonIcon = (props: SvgProps) => (
    <Svg
        width={24}
        height={25}
        viewBox="0 0 24 25"
        fill="none"
        {...props}
    >
        <Path
            d="M12 12.3481C14.7614 12.3481 17 10.1096 17 7.34814C17 4.58672 14.7614 2.34814 12 2.34814C9.23858 2.34814 7 4.58672 7 7.34814C7 10.1096 9.23858 12.3481 12 12.3481Z"
            stroke="#233D79"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M20.5901 22.3481C20.5901 18.4781 16.7402 15.3481 12.0002 15.3481C7.26015 15.3481 3.41016 18.4781 3.41016 22.3481"
            stroke="#233D79"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default PersonIcon;