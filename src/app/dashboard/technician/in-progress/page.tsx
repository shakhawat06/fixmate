import TechnicianInProgress from "@/components/dashboard/TechnicianInProgress";
import { auth } from "@/lib/auth"; // path to your Better Auth server instance
import { headers } from "next/headers";
import React from "react";

const InProgressPage = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const email = session?.user.email;

  const res = await fetch(`${API_URL}/in-progress/${email}`, {
    cache: "no-cache",
  });

  const requests = await res.json();

  console.log(requests);
  


  return <TechnicianInProgress requests={requests} />;
};

export default InProgressPage;