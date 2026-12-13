/** wa.me link to a customer's Indian mobile number. */
export const waTo = (phone: string, text: string) => `https://wa.me/${(phone || "").replace(/\D/g, "").replace(/^(?:91)?(\d{10})$/, "91$1")}?text=${encodeURIComponent(text)}`;
