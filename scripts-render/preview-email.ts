// Render the real welcome-email HTML to a local file for a visual check of
// the new logo header (not part of the Next.js build; dev tooling only).
import { welcomeEmailHtml } from "../src/lib/email";
import { writeFileSync, mkdirSync, copyFileSync } from "node:fs";

const base = "."; // relative → logo resolves from the same folder
const html = welcomeEmailHtml(
  "Expat Money Lab",
  "./Expat_Money_Starter_Kit.pdf",
  null,
  base
);
mkdirSync("/tmp/preview", { recursive: true });
writeFileSync("/tmp/preview/email-preview.html", html);
copyFileSync(
  "/home/z/my-project/expatmoneylab/public/logo-email.png",
  "/tmp/preview/logo-email.png"
);
console.log("written /tmp/preview/email-preview.html");
