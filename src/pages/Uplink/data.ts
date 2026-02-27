export const validate = (values: any) => {
  const errors: any = {};
  if (!values.email) {
    errors.email = "REQUIRED_IDENTIFIER";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
    errors.email = "INVALID_ENCODING";
  }
  if (!values.message) {
    errors.message = "VOID_PAYLOAD_NOT_ALLOWED";
  }
  return errors;
};

export const FORM_FIELDS = [
  {
    name: "email",
    label: "SENDER_ID (Email)",
    multiline: false,
    rows: 1,
  },
  {
    name: "subject",
    label: "PROTOCOL (Subject)",
    multiline: false,
    rows: 1,
  },
  {
    name: "message",
    label: "ENCRYPTED_MESSAGE",
    multiline: true,
    rows: 6,
  },
];
