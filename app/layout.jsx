export const metadata = {
  title: "Garden of Intent",
  description: "Return here when the small self rushes back in.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
