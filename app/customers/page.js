"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch("/api/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer List</h1>
      {customers.length === 0 ? (
        <p>No customers found</p>
      ) : (
        <ul>
          {customers.map((cust) => (
            <li key={cust.id}>
              <Link href={`/customers/${cust.id}`}>
                {cust.name} (Member #{cust.memberNumber})
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
