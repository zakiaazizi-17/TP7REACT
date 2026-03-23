import { useState, useEffect } from 'react';


const DataFetcher = ({
  children,
  initialData = ['zakia', 'nour', 'malak'],
  delay = 500
}) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(initialData);
      setLoading(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [initialData, delay]);

  if (loading) {
    return <div>Chargement des données...</div>;
  }

  return children(items);
};

export default DataFetcher;