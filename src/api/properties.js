export const getProperties = async () => {
  const response = await fetch("http://localhost:8080/api/properties");
  if (!response.ok) {
    throw new Error("Failed to load properties.");
  }

  return response.json();
};
