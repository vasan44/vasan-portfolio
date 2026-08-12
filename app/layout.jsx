import "./globals.css";

export const metadata = {
  title: "Vasan K | MERN Stack Developer",
  description:
    "Portfolio of Vasan K, MERN Stack Developer skilled in React, Node.js, Express, MongoDB, MySQL, and AI-assisted web development.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
