import { useState, useEffect } from 'react';
import api from '../service/api';
import { Heart} from 'lucide-react';
import { Link } from "react-router-dom";
import { type product} from '../types';
import Navbar from '../components/Navbar';


export default function Products() {
  const [products, setProducts] = useState<product[]>([]);
  useEffect(() => {
    api.get('/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  }, []);





  const addFavorite = async (pro: product) => {
    try {
      await api.post('/user/favorites', { prodId: pro.id });

      const savedFavorites: product[] = JSON.parse(localStorage.getItem('favorites') || '[]');
      const alreadySaved = savedFavorites.some(favorite => favorite.id === pro.id);

      if (!alreadySaved) {
        localStorage.setItem('favorites', JSON.stringify([...savedFavorites, pro]));
      }

      alert('Producto agregado a favoritos');
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'No se pudo agregar el producto a favoritos';
      alert(errorMessage);
    }
  };

  return (
    <>
      <Navbar/>

      <div className="p-8 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products.map(product => (
            <div
              key={product.id}
              className="cursor-pointer p-4 border rounded hover:bg-gray-100 transition duration-300"
            >
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600">{product.description}</p>
              <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
              <button
                    onClick={() => addFavorite(product)}
                    className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300"
                  >
                    <Heart size={18} />
                  </button>
                  <Link
                    to={`/products/${product.id}`}
                    className="inline-block mt-3 text-blue-600 hover:underline"
                    >
                    Ver detalle
</Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}