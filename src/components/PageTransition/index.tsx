import React from "react";
import { glitchVariants, TransitionWrapper } from "./styles";

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <TransitionWrapper
      variants={glitchVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </TransitionWrapper>
  );
};
