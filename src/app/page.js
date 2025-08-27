import Footer from "@/omponents/Footer";
import Navbar from "@/omponents/Navbar";


export default function Home() {
  return (
    <>
      <Navbar />
      <section className="hero p-10 text-center bg-blue-100">
        <h1 className="text-4xl font-bold mb-4">Welcome to My Store</h1>
        <p>Find the best products here</p>
      </section>
      <section className="product-highlights p-10">
        <h2 className="text-2xl font-semibold mb-4">Product Highlights</h2>
        <p>Check out our popular products!</p>
      </section>
      <Footer />
    </>
  );
}