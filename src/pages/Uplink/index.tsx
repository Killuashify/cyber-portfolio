import { useState } from "react";
import { Form, Field } from "react-final-form";
import { Container, Stack, Collapse } from "@mui/material";
import { simulateTransmission } from "../../core/api/satellite";
import { SEO } from "../../components/SEO";
import { validate, FORM_FIELDS } from "./data";
import {
  UplinkContainer,
  HeaderStack,
  StatusLight,
  ConnectionText,
  UplinkHeader,
  UplinkDescription,
  TerminalInput,
  SuccessAlert,
  SubmitButton,
  ButtonContainer,
} from "./styles";

export const Uplink = () => {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (values: any) => {
    try {
      await simulateTransmission(values);
      setSubmitted(true);
    } catch (error) {
      console.error("TRANSMISSION_INTERRUPTED");
    }
  };

  return (
    <>
      <SEO
        title="UPLINK"
        description="Initiate secure connection and send encrypted data packets."
      />

      <Container maxWidth="sm">
        <UplinkContainer>
          <HeaderStack>
            <StatusLight />
            <ConnectionText variant="overline">
              SECURE_CONNECTION: ESTABLISHED
            </ConnectionText>
          </HeaderStack>

          <UplinkHeader variant="h2">{">"} UPLINK_GATEWAY</UplinkHeader>

          <UplinkDescription variant="body2">
            Send a data packet to initiate cooperation. All signals are
            encrypted.
          </UplinkDescription>
        </UplinkContainer>

        <Collapse in={submitted}>
          <SuccessAlert variant="outlined" severity="success">
            [SYSTEM]: DATA_PACKET_RECEIVED. Stand by for decryption.
          </SuccessAlert>
        </Collapse>

        {!submitted && (
          <Form
            onSubmit={onSubmit}
            validate={validate}
            render={({ handleSubmit, submitting, invalid }) => (
              <form onSubmit={handleSubmit}>
                <Stack spacing={3}>
                  {FORM_FIELDS.map((field) => (
                    <Field key={field.name} name={field.name}>
                      {({ input, meta }) => (
                        <TerminalInput
                          {...input}
                          fullWidth
                          label={field.label}
                          multiline={field.multiline}
                          rows={field.rows}
                          variant="outlined"
                          error={meta.touched && !!meta.error}
                          helperText={
                            meta.touched && meta.error ? meta.error : " "
                          }
                        />
                      )}
                    </Field>
                  ))}

                  <ButtonContainer>
                    <SubmitButton
                      type="submit"
                      disabled={submitting || invalid}
                    >
                      {submitting ? "EXECUTING_TRANSFER..." : "EXECUTE_SEND()"}
                    </SubmitButton>
                  </ButtonContainer>
                </Stack>
              </form>
            )}
          />
        )}
      </Container>
    </>
  );
};
