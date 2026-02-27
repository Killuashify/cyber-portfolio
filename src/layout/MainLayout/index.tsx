import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../Navbar";
import { PageTransition } from "../../components/PageTransition";
import { LayoutWrapper, MainContent, FooterContainer } from "./styles";

export const MainLayout = () => {
  const location = useLocation();

  return (
    <LayoutWrapper>
      <Navbar />

      <MainContent>
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </MainContent>

      <FooterContainer>
        STATUS: <span>ONLINE</span> // LOCATION: {location.pathname} // SYSTEM:
        READY
      </FooterContainer>
    </LayoutWrapper>
  );
};
