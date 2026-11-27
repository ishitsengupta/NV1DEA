import "./globals.css";
import { Toaster } from "sonner";

export const metadata = { title: "NV1DEA", description: "Employee Management System" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}