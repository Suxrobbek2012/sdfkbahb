import React, { useState } from 'react'
import { Heart } from 'lucide-react'
import apl from '../assets/apl.png'
import gru from '../assets/Group 1.png'
import ban from '../assets/ban.png'




const productImages = {
  iphone: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgwIiBoZWlnaHQ9IjIyMCIgdmlld0JveD0iMCAwIDE4MCAyMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJwaG9uZUdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM5MzMzZWEiLz48c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iIzMzMzMzMyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzAwMDAwMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjE0MCIgaGVpZ2h0PSIxODAiIHJ4PSIyNSIgZmlsbD0idXJsKCNwaG9uZUdyYWQpIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIvPjxyZWN0IHg9IjQwIiB5PSI0MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxNDAiIHJ4PSIxMCIgZmlsbD0iIzAwMCIvPjxjaXJjbGUgY3g9IjkwIiBjeT0iMzAiIHI9IjMiIGZpbGw9IiM2NjYiLz48L3N2Zz4=',
  camera: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDE4MCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3QgeD0iMjAiIHk9IjMwIiB3aWR0aD0iMTQwIiBoZWlnaHQ9IjgwIiByeD0iMTAiIGZpbGw9IiMzMzMiLz48Y2lyY2xlIGN4PSI5MCIgY3k9IjcwIiByPSIzMCIgZmlsbD0iIzAwMCIgc3Ryb2tlPSIjNjY2IiBzdHJva2Utd2lkdGg9IjMiLz48Y2lyY2xlIGN4PSI5MCIgY3k9IjcwIiByPSIyMCIgZmlsbD0iIzQ0NCIvPjxyZWN0IHg9IjEzMCIgeT0iNDAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIxNSIgcng9IjMiIGZpbGw9IiM2NjYiLz48L3N2Zz4=',
  watch: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjE0MCIgdmlld0JveD0iMCAwIDEyMCAxNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3QgeD0iMzAiIHk9IjQwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHJ4PSIxNSIgZmlsbD0iI2VlZSIgc3Ryb2tlPSIjY2NjIiBzdHJva2Utd2lkdGg9IjIiLz48cmVjdCB4PSIzNSIgeT0iNDUiIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgcng9IjEwIiBmaWxsPSIjMDA3QUZGIi8+PHJlY3QgeD0iNDUiIHk9IjMwIiB3aWR0aD0iMzAiIGhlaWdodD0iMTUiIHJ4PSI3IiBmaWxsPSIjZGRkIi8+PHJlY3QgeD0iNDUiIHk9IjEwNSIgd2lkdGg9IjMwIiBoZWlnaHQ9IjE1IiByeD0iNyIgZmlsbD0iI2RkZCIvPjwvc3ZnPg==',
  airpods: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDE2MCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGVsbGlwc2UgY3g9IjgwIiBjeT0iNDAiIHJ4PSI2MCIgcnk9IjMwIiBmaWxsPSIjZjVmNWY1IiBzdHJva2U9IiNkZGQiIHN0cm9rZS13aWR0aD0iMiIvPjxlbGxpcHNlIGN4PSI1MCIgY3k9IjgwIiByeD0iMTUiIHJ5PSIyNSIgZmlsbD0iI2Y1ZjVmNSIgc3Ryb2tlPSIjZGRkIiBzdHJva2Utd2lkdGg9IjIiLz48ZWxsaXBzZSBjeD0iMTEwIiBjeT0iODAiIHJ4PSIxNSIgcnk9IjI1IiBmaWxsPSIjZjVmNWY1IiBzdHJva2U9IiNkZGQiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==',
  galaxyWatch: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjE0MCIgdmlld0JveD0iMCAwIDEyMCAxNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iNjAiIGN5PSI3MCIgcj0iNDAiIGZpbGw9IiMwMDAiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIzIi8+PGNpcmNsZSBjeD0iNjAiIGN5PSI3MCIgcj0iMzAiIGZpbGw9IiMwMDgwMDAiLz48dGV4dCB4PSI2MCIgeT0iNzUiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjEyIiBmb250LWZhbWlseT0iQXJpYWwiPjEyPC90ZXh0Pjwvc3ZnPg==',
  galaxyFold: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgODAgMTYwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHg9IjEwIiB5PSIyMCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjEyMCIgcng9IjEwIiBmaWxsPSIjMTExIi8+PHJlY3QgeD0iMTUiIHk9IjMwIiB3aWR0aD0iNTAiIGhlaWdodD0iMTAwIiByeD0iNSIgZmlsbD0iIzAwNEY4QyIvPjxsaW5lIHgxPSI0MCIgeTE9IjIwIiB4Mj0iNDAiIHkyPSIxNDAiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+',
  galaxyBuds: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQwIiBoZWlnaHQ9IjgwIiB2aWV3Qm94PSIwIDAgMTQwIDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxlbGxpcHNlIGN4PSI0NSIgY3k9IjQwIiByeD0iMjAiIHJ5PSIyNSIgZmlsbD0iIzMzMyIvPjxlbGxpcHNlIGN4PSI5NSIgY3k9IjQwIiByeD0iMjAiIHJ5PSIyNSIgZmlsbD0iIzMzMyIvPjxjaXJjbGUgY3g9IjQ1IiBjeT0iMzUiIHI9IjgiIGZpbGw9IiM2NjYiLz48Y2lyY2xlIGN4PSI5NSIgY3k9IjM1IiByPSI4IiBmaWxsPSIjNjY2Ii8+PC9zdmc+',
  ipad: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDE0MCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjE2MCIgcng9IjE1IiBmaWxsPSIjZjVmNWY1IiBzdHJva2U9IiNkZGQiIHN0cm9rZS13aWR0aD0iMiIvPjxyZWN0IHg9IjIwIiB5PSIzMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIHJ4PSI1IiBmaWxsPSIjMDA3QUZGIi8+PGNpcmNsZSBjeD0iNzAiIGN5PSIxNTUiIHI9IjgiIGZpbGw9IiM5OTkiLz48L3N2Zz4='
}

const productsData = [
  {
    id: 1,
    imge: apl,
    name: "Apple iPhone 14 Pro Max 128GB Deep Purple",
    price: "$900",
    image: productImages.iphone
  },
  {
    id: 2,
    imge: apl,
    name: "Blackmagic Pocket Cinema Camera 6k",
    price: "$2535",
    image: productImages.camera
  },
  {
    id: 3,
    imge: apl,
    name: "Apple Watch Series 9 GPS 41mm Starlight Aluminium",
    price: "$399",
    image: productImages.watch
  },
  {
    id: 4,
    imge: apl,
    name: "AirPods Max Silver Starlight Aluminium",
    price: "$549",
    image: productImages.airpods
  },
  {
    id: 5,
    imge: apl,
    name: "Samsung Galaxy Watch6 Classic 47mm Black",
    price: "$369",
    image: productImages.galaxyWatch
  },
  {
    id: 6,
    imge: apl,
    name: "Galaxy Z Fold5 Unlocked | 256GB | Phantom Black",
    price: "$1799",
    image: productImages.galaxyFold
  },
  {
    id: 7,
    imge: apl,
    name: "Galaxy Buds FE Graphite",
    price: "$99.99",
    image: productImages.galaxyBuds
  },
  {
    id: 8,
    imge: apl,
    name: "Apple iPad 9 10.2'' 64GB Wi-Fi Silver (MK2L3) 2021",
    price: "$398",
    image: productImages.ipad
  }
]

const Section = () => {
  const [activeTab, setActiveTab] = useState('New Arrival')
  const [favorites, setFavorites] = useState(new Set([6])) 

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId)
      } else {
        newFavorites.add(productId)
      }
      return newFavorites
    })
  }

  const tabs = ['New Arrival', 'Bestseller', 'Featured Products']

  return (
    <section className="bg-white py-12 px-6 max-w-7xl mx-auto">
      <div className="flex gap-8 border-b border-gray-200 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 px-1 font-medium text-lg transition-colors relative ${
              activeTab === tab
                ? 'text-black border-b-2 border-black'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {productsData.map((product) => (
          <div
            key={product.id}
            className="bg-gray-50 rounded-xl p-6 relative group hover:shadow-lg transition-shadow"
          >
            <button
              onClick={() => toggleFavorite(product.id)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 transition-colors z-10"
            >
              <Heart
                className={`w-6 h-6 ${
                  favorites.has(product.id)
                    ? 'fill-red-500 text-red-500'
                    : 'text-gray-400 hover:text-red-400'
                } transition-colors`}
              />
            </button>

            <div className="flex justify-center mb-6">
              <img
                src={product.imge}
                alt={product.name}
                className="w-32 h-32 object-contain"
              />
            </div>

            <h3 className="text-sm font-medium text-gray-800 mb-4 line-clamp-2 h-10">
              {product.name}
            </h3>

            <div className="text-2xl font-bold text-black mb-4">
              {product.price}
            </div>

            <button className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors">
              Buy Now
            </button>
          </div>
        ))}
      </div>
      <section className='flex justify-center gap-4 mt-8'>
        <div className='justify-center gap-4 bg-gray-200 p-4 rounded-lg'>
            <img width={200} src={gru} alt="" />
            <h1 className='text-3xl'>Popular Products</h1>
            <p className='w-[296px]'>iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.</p>
            <button className='btn btn-border'>Shop Now</button>
        </div>
        <div className='justify-center gap-4 bg-gray-300 p-4 rounded-lg'>
            <img width={200} src={gru} alt="" />
            <h1 className='text-3xl'>Popular Products</h1>
            <p className='w-[296px]'>iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.</p>
            <button className='btn btn-border'>Shop Now</button>
        </div>
        <div className='justify-center gap-4 bg-gray-400 p-4 rounded-lg'>
            <img width={200} src={gru} alt="" />
            <h1 className='text-3xl'>Popular Products</h1>
            <p className='w-[296px]'>iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.</p>
            <button className='btn btn-border'>Shop Now</button>
        </div>
        <div className='justify-center gap-4 bg-gray-500 p-4 rounded-lg'>
            <img width={200} src={gru} alt="" />
            <h1 className='text-3xl'>Popular Products</h1>
            <p className='w-[296px]'>iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.</p>
            <button className='btn btn-border'>Shop Now</button>
            
        </div>

      </section>
        <h1 className='text-3xl font-bold'>discount 50%</h1>

      <div className='flex justify-center gap-4 mt-8'>
                <div className='justify-center w-84 gap-4 bg-gray-500 p-4 rounded-lg'>
            <img width={200} src={apl} alt="" />
            <h1 className='text-3xl'>Apple iPhone 14 Pro 512GB Gold (MQ233)</h1>
<h1 className='text-2xl font-bold'>
    $1437
</h1>
            <button className='btn btn-border'>Buy Now</button>
            
        </div>
                        <div className='justify-center w-84 gap-4 bg-gray-500 p-4 rounded-lg'>
            <img width={200} src={apl} alt="" />
            <h1 className='text-3xl'>Apple iPhone 14 Pro 512GB Gold (MQ233)</h1>
<h1 className='text-2xl font-bold'>
    $1437
</h1>
            <button className='btn btn-border'>Buy Now</button>
            
        </div>
                        <div className='justify-center w-84 gap-4 bg-gray-500 p-4 rounded-lg'>
            <img width={200} src={apl} alt="" />
            <h1 className='text-3xl'>Apple iPhone 14 Pro 512GB Gold (MQ233)</h1>
<h1 className='text-2xl font-bold'>
    $1437
</h1>
            <button className='btn btn-border'>Buy Now</button>
            
        </div>
                        <div className='justify-center w-84 gap-4 bg-gray-500 p-4 rounded-lg'>
            <img width={200} src={apl} alt="" />
            <h1 className='text-3xl'>Apple iPhone 14 Pro 512GB Gold (MQ233)</h1>
<h1 className='text-2xl font-bold'>
    $1437
</h1>
            <button className='btn btn-border'>Buy Now</button>
            
        </div>
      </div>
      <section>
            <div className="bg-black text-white">
      <section className="relative w-full h-[500px] flex items-center justify-center bg-black">
        <img
          src={ban}
          alt="banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 text-center">

        </div>
      </section>

      <footer className="bg-black text-gray-300 px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-xl font-bold text-white">cyber</h2>
          <p className="mt-3">
            We are a residential interior design firm located in Portland. Our
            boutique-studio offers more than
          </p>
          <div className="flex gap-4 mt-4 text-xl">
            <i className="fab fa-twitter"></i>
            <i className="fab fa-facebook"></i>
            <i className="fab fa-tiktok"></i>
            <i className="fab fa-instagram"></i>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2">
            <li>Bonus program</li>
            <li>Gift cards</li>
            <li>Credit and payment</li>
            <li>Service contracts</li>
            <li>Non-cash account</li>
            <li>Payment</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Assistance to the buyer
          </h3>
          <ul className="space-y-2">
            <li>Find an order</li>
            <li>Terms of delivery</li>
            <li>Exchange and return of goods</li>
            <li>Guarantee</li>
            <li>Frequently asked questions</li>
            <li>Terms of use of the site</li>
          </ul>
        </div>
      </footer>
    </div>
      </section>
    </section>
  )
}

export default Section
