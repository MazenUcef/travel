import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

interface ExcursionsIconActiveProps extends SvgProps {
    color?: string;
}

const ExcursionsIconActive = ({ color = '#F68924', ...props }: ExcursionsIconActiveProps) => (
    <Svg
        width={25}
        height={24}
        viewBox="0 0 25 24"
        fill="none"
        {...props}
    >
        <Path
            d="M22.5 10.75C22.91 10.75 23.25 10.41 23.25 10V9C23.25 4.59 21.91 3.25 17.5 3.25H11.25V5.5C11.25 5.91 10.91 6.25 10.5 6.25C10.09 6.25 9.75 5.91 9.75 5.5V3.25H7.5C3.09 3.25 1.75 4.59 1.75 9V9.5C1.75 9.91 2.09 10.25 2.5 10.25C3.46 10.25 4.25 11.04 4.25 12C4.25 12.96 3.46 13.75 2.5 13.75C2.09 13.75 1.75 14.09 1.75 14.5V15C1.75 19.41 3.09 20.75 7.5 20.75H9.75V18.5C9.75 18.09 10.09 17.75 10.5 17.75C10.91 17.75 11.25 18.09 11.25 18.5V20.75H17.5C21.91 20.75 23.25 19.41 23.25 15C23.25 14.59 22.91 14.25 22.5 14.25C21.54 14.25 20.75 13.46 20.75 12.5C20.75 11.54 21.54 10.75 22.5 10.75ZM11.25 14.17C11.25 14.58 10.91 14.92 10.5 14.92C10.09 14.92 9.75 14.58 9.75 14.17V9.83C9.75 9.42 10.09 9.08 10.5 9.08C10.91 9.08 11.25 9.42 11.25 9.83V14.17Z"
            fill={color}
        />
    </Svg>
);

export default ExcursionsIconActive;