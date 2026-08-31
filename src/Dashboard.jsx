import { useState, useEffect } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'

function Dashboard() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setItems(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [])

  if (loading) return <p className='p-5 text-gray-500 text-3xl'>Loading Items</p>
  if (error) return <p className='p-5 text-gray-500 text-3xl'>Error:</p>

  return (
    <div className='p-5 font-sans'>
      <h1 className='text-2xl font-bold mb-1'>Dashboard</h1>
      <h3>Click on any item to see their details.</h3>
      <div className='grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4'>
        {items.map((item) => (
          <Link key={item.id} to={`/item/${item.id}`}
            className="block border border-gray-200 rounded-lg p-3 no-underline text-inherit hover:shadow-md hover:border-gray-300 transition">
            <img src={item.image} alt={item.title} className="w-full h-36 object-contain mb-2" />
            <h3 className="text-sm font-medium line-clamp-2">{item.title}</h3>
            <p className="font-bold mt-1">${item.price}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard