import "./globals.css";
import "./App.scss";
import { Figtree, Syne } from "next/font/google";
import NavBar from "./NavBar";
import { ReduxProvider } from "./ReduxProvider";
import { ThemeProvider } from "./ThemeContext";
import Footer from "./components/Footer";
import { BracketContext } from "./context/BracketContext";
import BootstrapClient from "./components/BootstrapClient";
import FloatingControls from './components/FloatingControls/FloatingControls';
import MaintenancePageContent from "./components/MaintenancePageContent";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-dadgad-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-dadgad-body",
  display: "swap",
});

export const metadata = {
  title: "Dadgad",
  description: "Build the Ultimate Song Bracket for Your Favorite Artist. Pick your favorites, round by round. Crown your winner. Share your bracket with the world.",
  icons: {
    icon: [
      { url: 'icon.png', type: 'image/png' }
    ]
  },
  other: {
    "theme-color": "#ff06f8",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Dadgad",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const mainLayout = (
    <ReduxProvider>
      <BracketContext>
      <ThemeProvider>
        <div className="d-flex flex-column min-vh-100">
          <NavBar />
          <main className="flex-grow-1 bg-my-gradient">
            {children}
          </main>
          <FloatingControls />
          <Footer />
        </div>
        <BootstrapClient />
      </ThemeProvider>
      </BracketContext>
    </ReduxProvider>
  )
  return (
    <html lang="en" className={`${syne.variable} ${figtree.variable}`}>
      <body>
        { process.env.NEXT_PUBLIC_MAINTENANCE_MODE ? <MaintenancePageContent /> : mainLayout}
      </body>
    </html>
  );
}
