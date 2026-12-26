import TechnicianRequests from "@/components/dashboard/TechnicianRequests";
import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";
import React from "react";

const RequestsPage = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const email = session?.user.email;

  const res = await fetch(`${API_URL}/requests/${email}`, {
    cache: "no-cache",
  });

  const requests = await res.json();


  return <TechnicianRequests requests={requests} />;
};

export default RequestsPage;
