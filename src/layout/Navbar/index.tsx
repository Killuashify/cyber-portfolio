import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Container,
  Stack,
  IconButton,
  List,
  ListItem,
  ListItemButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import {
  Logo,
  NavItem,
  CyberDrawer,
  MobileMenuContainer,
  CloseMenuButton,
  MobileNavWrapper,
  MobileNavItemText,
} from "./styles";

const NAV_LINKS = [
  { path: "/", label: "NEXUS" },
  { path: "/archives", label: "ARCHIVES" },
  { path: "/contact", label: "UPLINK" },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerContent = (
    <MobileMenuContainer onClick={handleDrawerToggle}>
      <CloseMenuButton onClick={handleDrawerToggle}>
        <CloseIcon />
      </CloseMenuButton>

      <MobileNavWrapper>
        <List>
          {NAV_LINKS.map((link) => (
            <ListItem disablePadding key={link.path}>
              <ListItemButton
                component={NavLink}
                to={link.path}
                sx={{ justifyContent: "center" }}
              >
                <MobileNavItemText
                  primary={link.label}
                  isActive={location.pathname === link.path}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </MobileNavWrapper>
    </MobileMenuContainer>
  );

  return (
    <>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Logo onClick={() => (window.location.href = "/")}>
            [CYBER_<span>FOLIO</span>]
          </Logo>

          <Stack direction="row" sx={{ display: { xs: "none", md: "block" } }}>
            {NAV_LINKS.map((link) => (
              <NavItem key={link.path} to={link.path}>
                {link.label}
              </NavItem>
            ))}
          </Stack>

          <IconButton
            color="primary"
            aria-label="open drawer"
            edge="end"
            onClick={handleDrawerToggle}
            sx={{ display: { md: "none" } }}
          >
            <MenuIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Stack>
      </Container>

      <CyberDrawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawerContent}
      </CyberDrawer>
    </>
  );
};
