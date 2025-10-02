"use client";

import { useEffect, useState } from "react";

export default function CustomerDetail({ params }) {
  const { id } = params;
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    fetch(`/api/customers/${id}`)
      .then((res) => res.json())
      .then((data) => setCustomer(data));
  }, [id]);

  if (!customer) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{customer.name}</h1>
      <p><strong>Date of Birth:</strong> {new Date(customer.dateOfBirth).toDateString()}</p>
      <p><strong>Member Number:</strong> {customer.memberNumber}</p>
      <p><strong>Interests:</strong> {customer.interests}</p>
    </div>
  );
}
