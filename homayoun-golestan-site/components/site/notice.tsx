export function FormNotice({ code }: { code?: string }) {
  if (!code) return null;
  const messages: Record<string, { text: string; type: "success" | "error" | "info" }> = {
    success: { text: "Thank you. Your message has been received.", type: "success" },
    invalid: { text: "Please check the required fields and email address.", type: "error" },
    error: { text: "The message could not be saved. Please try again later.", type: "error" },
    "not-connected": { text: "The form is designed, but saving will be enabled after the Supabase project is connected.", type: "info" },
    credentials: { text: "Email or password was not accepted.", type: "error" },
    "not-admin": { text: "This account does not have administrator access.", type: "error" },
    "not-configured": { text: "Supabase is not connected yet. Configure the environment variables first.", type: "info" },
  };
  const message = messages[code];
  if (!message) return null;
  return <p className={`form-notice ${message.type}`} role="status">{message.text}</p>;
}
