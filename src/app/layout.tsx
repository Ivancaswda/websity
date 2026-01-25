import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {AuthProvider} from "@/context/AuthProvider";
import {Toaster} from "@/components/ui/sonner";
import {OnSaveProvider} from "@/context/OnSaveProvider";
import Footer from "@/app/_components/Footer";
import {GoogleOAuthProvider} from "@react-oauth/google";
import {ThemeProvider} from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Websity",
  description: "Generate websites in minutes using cheap AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <AuthProvider>
          <OnSaveProvider>


          <html lang="en">
              <body
                  className={`${geistSans.variable} ${geistMono.variable} antialiased`}
              >
              <ThemeProvider
                  attribute="class"
                  defaultTheme="system"
                  enableSystem
                  disableTransitionOnChange
              >
                  <GoogleOAuthProvider clientId={process.env.GOOGLE_CLIENT_ID!} >
                      {children}
                  </GoogleOAuthProvider>


                  <Toaster/>
              </ThemeProvider>
              </body>
          </html>
          </OnSaveProvider>
      </AuthProvider>
  );
}
