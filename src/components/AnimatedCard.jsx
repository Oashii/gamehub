import React from "react";
import { useSpring, animated } from "@react-spring/web";

const AnimatedCard = ({ children }) => {
  const animation = useSpring({
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 200, friction: 20 },
  });

  return <animated.div style={animation}>{children}</animated.div>;
};

export default AnimatedCard;
