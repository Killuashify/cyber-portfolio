import { useState, useEffect, useRef } from "react";
import { Form, Field } from "react-final-form";
import { Box, Typography, Container } from "@mui/material";
import { simulateTransmission } from "../../core/api/satellite";
import { TerminalWrapper, LogContainer, HiddenInput, Prompt } from "./styles";

export const ContactTerminal = () => {
  const [logs, setLogs] = useState<string[]>([
    "--- TERMINAL SESSION INITIALIZED ---",
    "ESTABLISHING SECURE UPLINK...",
    "READY FOR INPUT.",
    " ",
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const onSubmit = async (values: any) => {
    const command = values.command?.trim();
    if (!command) return;

    setLogs((prev) => [...prev, `> ${command}`]);

    try {
      await simulateTransmission({ command });
      setLogs((prev) => [...prev, "SUCCESS: Пакет данных доставлен.", " "]);
    } catch (e) {
      setLogs((prev) => [
        ...prev,
        "ERROR: Сбой передачи. Попробуйте снова.",
        " ",
      ]);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="caption"
          sx={{ color: "primary.main", opacity: 0.7 }}
        >
          DEVICE: /dev/ttyS001 | BAUD: 9600
        </Typography>
      </Box>

      <TerminalWrapper>
        <LogContainer ref={scrollRef}>
          {logs.map((log, i) => (
            <Typography
              key={i}
              sx={{
                color: log.startsWith("ERROR")
                  ? "#ff003c"
                  : log.startsWith(">")
                    ? "#fff"
                    : "#888",
                fontSize: "0.9rem",
                lineHeight: 1.4,
                fontFamily: "inherit",
              }}
            >
              {log}
            </Typography>
          ))}
        </LogContainer>

        <Form
          onSubmit={onSubmit}
          render={({ handleSubmit, form, submitting }) => (
            <form
              onSubmit={async (e) => {
                await handleSubmit(e);
                form.reset();
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Prompt>{">"}</Prompt>
                <Field name="command">
                  {({ input }) => (
                    <HiddenInput
                      {...input}
                      autoFocus
                      autoComplete="off"
                      disabled={submitting}
                      placeholder={submitting ? "SENDING..." : ""}
                    />
                  )}
                </Field>
              </Box>
            </form>
          )}
        />
      </TerminalWrapper>

      <Typography
        variant="caption"
        sx={{ display: "block", mt: 2, textAlign: "right", opacity: 0.3 }}
      >
        v4.0.2-STABLE // ENCRYPTION: AES-256
      </Typography>
    </Container>
  );
};
