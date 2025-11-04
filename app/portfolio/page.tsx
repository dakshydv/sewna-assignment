import { Portfolio } from "@/components/portfolio";
import axios from "axios";

export default async function PortfolioPage() {
  const response = await axios.get<{ products: any[] }>("http://localhost:3000/api/product");

  return <Portfolio savedProducts={response.data.products} />;
}
