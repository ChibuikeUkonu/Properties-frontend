import axios from 'axios';

// This function runs on the server for every request
export async function getServerSideProps() {
  try {
    // Note: we are using the full URL because this runs on the server.
    // Alternatively, use an environment variable for the base URL.
    const response = await axios.get('http://localhost:5000/api/data');
    return {
      props: {
        data: response.data
      }
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        data: null,
        error: 'Failed to fetch data'
      }
    };
  }
}

// The page component receives the props from getServerSideProps
export default function HomePage({ data, error }) {
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Data from backend:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}