import React from "react";
import { Button } from "@mui/material";

import { CyberButtonRoot } from "./styles";

type CyberButtonProps = React.ComponentProps<typeof Button>;

export const CyberButton = (props: CyberButtonProps) => {
  return <CyberButtonRoot {...props} />;
};
