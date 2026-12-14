import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource/caveat/700.css";
import "./style.css";
export const metadata = {
  title: "Merge Conflict • A developer crafting game",
  description: "Start with electricity. End with technical debt.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
