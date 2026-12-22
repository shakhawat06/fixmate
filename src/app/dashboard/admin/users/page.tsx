
import React from "react";
import UsersTable from "./UsersTable";

const UsersPage = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${API_URL}/users`);
  const users = await res.json();

  return <UsersTable users={users} />;
};

export default UsersPage;
