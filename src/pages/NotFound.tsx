import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

const NotFound = () => (
  <Layout>
    <section className="grid min-h-[85svh] content-center justify-items-center gap-5">
      <img src="/art/terminal.svg" alt="" width={64} />
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <Link to="/" className="text-link">
        <ArrowLeft size={18} /> Back to home
      </Link>
    </section>
  </Layout>
);

export default NotFound;
