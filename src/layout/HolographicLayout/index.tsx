import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../Navbar";
import { PageTransition } from "../../components/PageTransition";

import {
  LayoutWrapper,
  HoloContainer,
  HoloPanel,
  TechGrid,
  ScanLine,
  ContentWrapper,
} from "./styles";

export const HolographicLayout = () => {
  const location = useLocation();

  return (
    <LayoutWrapper>
      <Navbar />

      <HoloContainer maxWidth="md">
        <HoloPanel>
          <TechGrid />
          <ScanLine />
          <ContentWrapper>
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </ContentWrapper>
        </HoloPanel>
      </HoloContainer>
    </LayoutWrapper>
  );
};
