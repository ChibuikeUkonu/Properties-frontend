// This is an async Server Component in the App Router.
// It runs on the server by default.

async function getData() {
  try {
    const res = await fetch('http://localhost:5000/api/data', {
      // cache: 'no-store' // Uncomment if you don't want to cache the data
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch data');
    }

    return res.json();
  } catch (error) {
    console.error('Error fetching data:', error);
    return null;
  }
}

export default async function HomePage() {
  const data = await getData();

  if (!data) {
    return <div>Error: Failed to fetch data</div>;
  }

  return (
    <div>
      <h1>Data from backend:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}