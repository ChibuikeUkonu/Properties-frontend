'use client'; // This is a client component

import { useFetchData } from '../hooks/useFetchData'; // We can use the custom hook we defined earlier

export default function ClientPage() {
  const { data, loading, error } = useFetchData();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h1>Data from backend (client-side):</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}