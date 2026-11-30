import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import AppRouter from "./routes/AppRouter";

export default function App() {
  return (
    <>
      {/* Header global yang tampil di seluruh halaman */}
      <Header />

      {/* Konten berubah sesuai route */}
      <AppRouter />

      {/* Footer global yang tampil di seluruh halaman */}
      <Footer />
    </>
  );
}
