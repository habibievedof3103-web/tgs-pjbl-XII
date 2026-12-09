import "./globals.css";

export const metadata = {
  title: "noctyreshopp - Pusat Penjualan Celana Terlengkap",
  description:
    "Pusat penjualan celana premium: Cargo, Chino, Denim Jeans, Jogger, Trouser, hingga Short Pants.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-[#060a17] text-white min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
