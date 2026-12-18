import Tilt from 'react-parallax-tilt';
import { useReducedMotion } from 'framer-motion';

// Tilt that turns itself off for reduced-motion users and never uses the gyroscope
const SafeTilt = (props) => {
    const reduced = useReducedMotion();
    return <Tilt {...props} gyroscope={false} tiltEnable={!reduced} />;
};

export default SafeTilt;
