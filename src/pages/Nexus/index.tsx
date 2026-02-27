import { useState, useEffect, useMemo } from "react";
import { Box, Stack, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { CyberButton } from "../../components/CyberButton";
import { SEO } from "../../components/SEO";
import { SKILLS, TERMINAL_LINES } from "./data";
import {
  NexusContainer,
  MainStack,
  MainGrid,
  DossierCol,
  SkillsCol,
  SkillsGrid,
  DossierContentStack,
  HeroSection,
  BackgroundTitle,
  SystemHeader,
  TerminalBox,
  TerminalLine,
  TerminalCursor,
  GlitchHeader,
  HeroSlogan,
  StatusBar,
  StatusText,
  DossierHeader,
  InfoBlock,
  DossierDivider,
  DossierLabel,
  DossierValue,
  DossierQuote,
  ActionButtons,
  SecondaryCyberButton,
  SkillCard,
  SkillName,
  SkillLevel,
  DetailWindow,
  DetailLabel,
  DetailText,
  LogContainer,
  LogLine,
} from "./styles";

const useScrambleText = (targetText: string) => {
  const [displayText, setDisplayText] = useState(targetText);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        targetText
          .split("")
          .map((_, index) => {
            if (index < iteration) return targetText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join(""),
      );
      if (iteration >= targetText.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
    return () => clearInterval(interval);
  }, [targetText]);

  return displayText;
};

export const Nexus = () => {
  const navigate = useNavigate();
  const [activeSkill, setActiveSkill] = useState(SKILLS[0]);
  const [sessionTime, setSessionTime] = useState(0);
  const titleText = useScrambleText("FRONTEND_ARCHITECT");
  const [lines, setLines] = useState<string[]>([]);
  const [glitchIntensity, setGlitchIntensity] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const speed = Math.abs(e.movementX) + Math.abs(e.movementY);
      if (speed > 60) {
        setGlitchIntensity(speed / 5);
        setTimeout(() => setGlitchIntensity(0), 150);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    let currentLine = 0;
    const timer = setInterval(() => {
      if (currentLine < TERMINAL_LINES.length) {
        setLines((prev) => [...prev, TERMINAL_LINES[currentLine]]);
        currentLine++;
      } else clearInterval(timer);
    }, 800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSessionTime((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const trustLevel = useMemo(() => {
    if (sessionTime < 10) return "ANALYZING_CONNECTION...";
    if (sessionTime < 30) return "INTEREST_DETECTED";
    return "HIGH_LOYALTY_CONFIRMED";
  }, [sessionTime]);

  return (
    <>
      <SEO title="NEXUS" description="Frontend Systems Architect Portfolio." />

      <NexusContainer>
        <MainStack>
          <HeroSection>
            <BackgroundTitle variant="h1">NEXUS</BackgroundTitle>
            <SystemHeader variant="caption">
              SYS_MAIN_DISPLAY // v.2.0_STABLE
            </SystemHeader>

            <TerminalBox>
              {lines.map((line, i) => (
                <TerminalLine key={i}>{line}</TerminalLine>
              ))}
              <TerminalCursor component="span">_</TerminalCursor>
            </TerminalBox>

            <GlitchHeader
              variant="h1"
              data-text={titleText}
              intensity={glitchIntensity}
            >
              {titleText}
            </GlitchHeader>

            <HeroSlogan variant="h5">
              I LOVE MAKING INSANE DESIGNS THAT’LL ABSOLUTELY BLOW YOUR MIND.
            </HeroSlogan>
          </HeroSection>

          <Box>
            <StatusBar>
              <StatusText>USER_SESSION: {sessionTime}s</StatusText>
              <StatusText>TRUST_LEVEL: {trustLevel}</StatusText>
            </StatusBar>

            <MainGrid>
              <DossierCol>
                <DossierHeader variant="h6">// SUBJECT_DOSSIER</DossierHeader>
                <InfoBlock>
                  <DossierContentStack>
                    <Box>
                      <DossierLabel>LOCATION:</DossierLabel>
                      <DossierValue>BRATISLAVA, SLOVAKIA [UTC+1]</DossierValue>
                    </Box>
                    <Box>
                      <DossierLabel>ROLE:</DossierLabel>
                      <DossierValue>FRONTEND_SYSTEMS_ARCHITECT</DossierValue>
                    </Box>
                    <DossierDivider />
                    <DossierQuote>
                      "MY MISSION IS TO TRANSFORM CHAOTIC DATA INTO
                      PRECISION-ENGINEERED INTERFACES."
                    </DossierQuote>

                    <ActionButtons>
                      <CyberButton onClick={() => navigate("/contact")}>
                        INITIATE_PROTOCOL
                      </CyberButton>
                      <SecondaryCyberButton
                        onClick={() => navigate("/archives")}
                      >
                        ACCESS_ARCHIVES
                      </SecondaryCyberButton>
                    </ActionButtons>
                  </DossierContentStack>
                </InfoBlock>
              </DossierCol>

              <SkillsCol>
                <DossierHeader variant="h6">// TECHNICAL_MODULES</DossierHeader>
                <SkillsGrid>
                  {SKILLS.map((skill) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={skill.name}>
                      <SkillCard
                        active={activeSkill.name === skill.name}
                        onMouseEnter={() => setActiveSkill(skill)}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <SkillName>{skill.name}</SkillName>
                          <SkillLevel>[{skill.level}]</SkillLevel>
                        </Stack>
                      </SkillCard>
                    </Grid>
                  ))}
                </SkillsGrid>

                <DetailWindow>
                  <DetailLabel>
                    MODULE_INTELLIGENCE_REPORT: {activeSkill.name}
                  </DetailLabel>
                  <DetailText>{activeSkill.details}</DetailText>
                </DetailWindow>
              </SkillsCol>
            </MainGrid>
          </Box>

          <LogContainer>
            <LogLine>{`> [LOG]: USER_HOVER_EVENT ON_MODULE [${activeSkill.name}]`}</LogLine>
            <LogLine>{"> [LOG]: SYSTEM_STATUS: NOMINAL"}</LogLine>
            <LogLine highlight>{"> [LOG]: READY_FOR_DEPLOYMENT..."}</LogLine>
          </LogContainer>
        </MainStack>
      </NexusContainer>
    </>
  );
};
