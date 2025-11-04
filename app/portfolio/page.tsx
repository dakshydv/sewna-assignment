import { Portfolio } from "@/components/portfolio";
import { prismaClient } from "@/lib/utils";

export default async function PortfolioPage() {
  // Query the database directly from the server during SSR/prerender.
  // Avoid making HTTP calls to localhost which are not available at build time.
  const products = await prismaClient.products.findMany();

  return <Portfolio savedProducts={products} />;
}
