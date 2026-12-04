import { decode, type LinkProvider } from "../../links";

const actions: Record<string, string> = { "mailto:": "Email", "tel:": "Telephone", "sms:": "Text message" };
export default {
  order: 0,
  resolve({ url, name }) {
    if (/^https?:$/.test(url.protocol)) return;
    if (Object.hasOwn(actions, url.protocol)) return { title: actions[url.protocol], text: decode(url.pathname).slice(0, 200) };
    return { title: name || "Link", text: "Opens using the " + url.protocol.slice(0, -1) + " protocol." };
  },
} satisfies LinkProvider;
