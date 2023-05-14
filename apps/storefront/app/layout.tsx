import "../styles/globals.css";
import { CartProvider } from "../components/CartContext";
import Header from "../components/Header";

export const metadata = {
  title: "Tiny Shop",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
