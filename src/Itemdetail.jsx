import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setItem(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  if (loading)
    return <p className="p-5 text-gray-500">Loading item...</p>;
  if (error)
    return <p className="p-5 text-red-500">Error: {error}</p>;

  return (
    <div className="p-5 font-sans">
      <Link to="/" className="text-blue-600 hover:underline">
        Back to Dashboard
      </Link>

      <div className="mt-5 max-w-md">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-72 object-contain mb-4"
        />
        <h1 className="text-xl font-bold mb-2">{item.title}</h1>
        <p className="mb-1">
          <span className="font-semibold">Category:</span> {item.category}
        </p>
        <p className="mb-1">
          <span className="font-semibold">Price:</span> ${item.price}
        </p>
        <p className="mb-1">
          <span className="font-semibold">Rating:</span>{" "}
          {item.rating?.rate} ({item.rating?.count} reviews)
        </p>
        <p className="mt-2 text-gray-600">
          <span className="font-semibold text-black">Description:</span>{" "}
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default ItemDetail;