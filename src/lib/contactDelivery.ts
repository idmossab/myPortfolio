export type ContactMessage = { name: string; email: string; message: string };

// This public URL is configuration, never an API key. Delivery credentials belong
// on the receiving server. See docs/contact-delivery.md for the endpoint contract.
const configuredEndpoint = (
  import.meta.env.VITE_CONTACT_ENDPOINT ?? "https://formspree.io/f/xpppakld"
).trim();
export const contactEndpoint =
  /^https:\/\/[^\s]+$/.test(configuredEndpoint) ||
  /^\/(?!\/)[^\s]*$/.test(configuredEndpoint)
    ? configuredEndpoint
    : null;

export async function deliverContactMessage(
  message: ContactMessage,
  endpoint: string,
  signal: AbortSignal,
): Promise<void> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(message),
    signal,
    credentials: "omit",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Delivery request failed");
  const receipt = await response.json();
  if (/^https:\/\/formspree\.io\/f\/[^/?#]+\/?$/.test(endpoint)) {
    // Formspree's AJAX contract uses a successful HTTP response for acceptance.
    // Reject explicit errors and non-JSON responses rather than claiming success.
    if (!receipt || typeof receipt !== "object" || Array.isArray(receipt) ||
        receipt.ok === false || receipt.errors) {
      throw new Error("Delivery was not confirmed");
    }
    return;
  }
  // A generic 200/HTML response (such as a static-host fallback) is not a receipt.
  if (receipt?.accepted !== true) throw new Error("Delivery was not confirmed");
}
