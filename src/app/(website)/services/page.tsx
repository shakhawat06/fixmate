import ServicesPage from "./ServicesTable";

const Page = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${API_URL}/services`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }
  const services = await res.json();

  return <ServicesPage services={services} />;
};

export default Page;


