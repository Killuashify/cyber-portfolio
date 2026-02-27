import { useState } from "react";
import { Box, Container, Stack, Grid } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { SEO } from "../../components/SEO";
import {
  PageHeader,
  PageSubHeader,
  FilterContainer,
  FilterItem,
  ProjectCard,
  ScanLine,
  CardHeader,
  ProjectID,
  StatusChip,
  ProjectTitle,
  ProjectDesc,
  LockOverlay,
  LockText,
  ProgressContainer,
  ProgressLabel,
  StyledLinearProgress,
  TechStack,
  TechChip,
} from "./styles";

const PROJECTS = [
  {
    id: "001",
    title: "NEXUS_PORTFOLIO_V1",
    status: "ONLINE",
    tech: ["REACT", "MUI_V7", "TYPESCRIPT"],
    desc: "Current active system. SPA with cyber-interface, dynamic routing, and security protocols.",
    clearance: "PUBLIC",
    progress: 100,
    link: "/",
  },
  {
    id: "002",
    title: "ENTERPRISE_CORE",
    status: "CLASSIFIED",
    tech: ["MICROSERVICES", "DOCKER", "HIGH_LOAD"],
    desc: "Critical infrastructure for the fintech sector. Data concealed under strict NDA protocols.",
    clearance: "TOP_SECRET",
    progress: 100,
  },
  {
    id: "003",
    title: "NEURAL_DASHBOARD",
    status: "IN_PROGRESS",
    tech: ["NEXT.JS", "OPENAI_API"],
    desc: "LLM integration into admin dashboard. Neural network training sequence initiated...",
    clearance: "LVL_3",
    progress: 42,
  },
  {
    id: "004",
    title: "UNKNOWN_PROTOCOL",
    status: "CORRUPTED",
    tech: ["???", "LEGACY_CODE"],
    desc: "CRITICAL_DATA_CORRUPTION. Attempting sector recovery...",
    clearance: "ERROR",
    progress: 0,
  },
];

export const Archives = () => {
  const [filter, setFilter] = useState("ALL");

  return (
    <>
      <SEO
        title="ARCHIVES"
        description="Classified project database and work history."
      />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack spacing={6}>
          <Box>
            <PageHeader variant="h2">PROJECT_ARCHIVES</PageHeader>
            <PageSubHeader variant="body1">
              // DATABASE_ACCESS_LEVEL: VISITOR
            </PageSubHeader>
          </Box>

          <FilterContainer>
            {["ALL", "ONLINE", "CLASSIFIED", "IN_PROGRESS"].map((lvl) => (
              <FilterItem
                key={lvl}
                onClick={() => setFilter(lvl)}
                active={filter === lvl}
              >
                [{lvl}]
              </FilterItem>
            ))}
          </FilterContainer>

          <Grid container spacing={3}>
            {PROJECTS.filter(
              (p) => filter === "ALL" || p.status === filter,
            ).map((project) => {
              const isLocked =
                project.status === "CLASSIFIED" ||
                project.status === "CORRUPTED";
              const isInProgress = project.status === "IN_PROGRESS";

              return (
                <Grid size={{ xs: 12, md: 6 }} key={project.id}>
                  <ProjectCard isLocked={isLocked}>
                    <ScanLine className="scan-line" />

                    <CardHeader>
                      <StatusChip status={project.status}>
                        {project.status}
                      </StatusChip>
                      <ProjectID>ID: {project.id}</ProjectID>
                    </CardHeader>

                    {isLocked && (
                      <LockOverlay>
                        <LockIcon
                          sx={{
                            fontSize: 40,
                            mb: 1,
                            color:
                              project.status === "CORRUPTED"
                                ? "text.secondary"
                                : "error.main",
                          }}
                        />
                        <LockText status={project.status} variant="caption">
                          {project.status === "CORRUPTED"
                            ? "DATA_CORRUPTED"
                            : "RESTRICTED_ACCESS (NDA)"}
                        </LockText>
                      </LockOverlay>
                    )}

                    <ProjectTitle variant="h5" isLocked={isLocked}>
                      {project.title}
                    </ProjectTitle>

                    <ProjectDesc variant="body2" isLocked={isLocked}>
                      {project.desc}
                    </ProjectDesc>

                    {isInProgress && (
                      <ProgressContainer>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          sx={{ mb: 0.5 }}
                        >
                          <ProgressLabel variant="caption">
                            COMPILING...
                          </ProgressLabel>
                          <ProgressLabel variant="caption">
                            {project.progress}%
                          </ProgressLabel>
                        </Stack>
                        <StyledLinearProgress
                          variant="determinate"
                          value={project.progress}
                        />
                      </ProgressContainer>
                    )}

                    <TechStack isLocked={isLocked}>
                      {project.tech.map((t) => (
                        <TechChip key={t} label={t} size="small" />
                      ))}
                    </TechStack>
                  </ProjectCard>
                </Grid>
              );
            })}
          </Grid>
        </Stack>
      </Container>
    </>
  );
};
