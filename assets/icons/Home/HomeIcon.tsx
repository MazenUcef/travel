import React from 'react';
import Svg, { Path, Mask, G } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';



const HomeIcon = ({ color = '#7A7A7A', size = 25 }) => (
    <Svg width={size} height={size} viewBox="0 0 25 24" fill="none">
        <Path d="M12.125 18V15" stroke={color} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <Path d="M10.1943 2.82009L3.26429 8.37009C2.48429 8.99009 1.98429 10.3001 2.15429 11.2801L3.48429 19.2401C3.72429 20.6601 5.08429 21.8101 6.52429 21.8101H17.7243C19.1543 21.8101 20.5243 20.6501 20.7643 19.2401L22.0943 11.2801C22.2543 10.3001 21.7543 8.99009 20.9843 8.37009L14.0543 2.83009C12.9843 1.97009 11.2543 1.97009 10.1943 2.82009Z" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </Svg>
)

export default HomeIcon;