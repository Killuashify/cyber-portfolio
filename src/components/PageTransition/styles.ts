import { styled } from "@mui/material/styles";
import { motion, type Variants } from "framer-motion";

export const glitchVariants: Variants = {
  initial: { opacity: 0, y: 10, filter: "blur(8px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: { opacity: 0, filter: "blur(10px)", transition: { duration: 0.2 } },
};

export const TransitionWrapper = styled(motion.div)({
  width: "100%",
});
