import React from 'react'
import logo from '../assets/logo (2).png'
import apple from '../assets/aplle.png'   
import play from '../assets/play.png'
import gay from '../assets/note.png'
import air from '../assets/pots.png'
import pod from '../assets/image 36.png'


const products = [
  { id: 1, name: "Apple iPhone 14 Pro Max 128GB Deep Purple", price: "$900" },
  { id: 2, name: "Blackmagic Pocket Cinema Camera 6k", price: "$2535" },
  { id: 3, name: "Apple Watch Series 9 GPS 41mm Starlight Aluminium", price: "$399" },
  { id: 4, name: "AirPods Max Silver Starlight Aluminium", price: "$549" },
  { id: 5, name: "Samsung Galaxy Watch6 Classic 47mm Black", price: "$369" },
  { id: 6, name: "Galaxy Z Fold5 Unlocked | 256GB | Phantom Black", price: "$1799" },
  { id: 7, name: "Galaxy Buds FE Graphite", price: "$99.99" },
  { id: 8, name: "Apple iPad 9 10.2'' 64GB Wi-Fi Silver (MK2L3) 2021", price: "$398" },
];

const Header = () => {
  return (
    <div>
      <header className='bg-gray-800 text-white'>
        <div className='container mx-auto'>
          <nav>
            <ul className='flex justify-between items-center bg-gray-800 text-white p-4'>
              <li className='w-32'><img src={logo} alt="Logo" /></li>
              <li className='w-32'>
                <input 
                  type="search" 
                  placeholder="🔍 Search..." 
                  className='border rounded-md px-2 py-1 text-black w-full'
                />
              </li>
              <li className='w-32 text-2xl'>Home</li>
              <li className='w-32 text-2xl'>About</li>
              <li className='w-32 text-2xl'>Contact Us</li>
              <li className='w-32 text-2xl'>Blog</li>
              <li className='w-32 text-2xl'>❤️</li>
              <li className='w-32 text-2xl'>🛒</li>
              <li className='w-32 text-2xl'>👤</li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className='container bg-[#211C24] flex justify-between text-white mx-auto p-8'>
          <div className='flex flex-col justify-center'>
            <h1 className='text-7xl font-bold'>IPhone 14 Pro</h1>
            <p className='mt-2'>Created to change everything for the better. For everyone</p>
            <button className='bg-blue-500 px-6 py-2 rounded-md mt-4'>Shop Now</button>
          </div>
          <div>
            <img src={apple} alt="iPhone" className='w-[400px]' />
          </div>
        </section>

        <section className='p-6'>
          <div className='flex gap-6'>
            <div>
              <div className='w-[720px] h-[328px] border bg-gray-300 relative'>
                <img className='absolute left-6 top-6 w-40' src={play} alt="" />
                <div className='pl-[460px] pt-20'>
                  <h1 className='text-4xl text-black font-bold'>Playstation 5</h1>
                  <p className='w-60 pt-8'>
                    Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.
                  </p>
                </div>
              </div>

              <div className='flex'>
                <div className='w-[360px] flex bg-gray-800 h-[320px] p-4'>
                  <img src={air} alt="AirPods" className='w-32'/>
                  <div>
                    <h1 className='text-xl text-white font-bold pt-28'>Apple AirPods Max</h1>
                    <p className='text-white pt-4'>Computational audio. Listen, it's powerful</p>
                  </div>
                </div>

                <div className='w-[360px] flex bg-white h-[320px] p-4'>
                  <img src={pod} alt="Vision Pro" className='w-32'/>
                  <div>
                    <h1 className='text-xl text-black font-bold pt-28'>Apple Vision Pro</h1>
                    <p className='text-black pt-4'>An immersive way to experience entertainment</p>
                  </div>
                </div>
              </div>
            </div>

            <div className='w-[820px] h-[649px] bg-gray-500 p-8 relative'>
              <h1 className='text-4xl text-black font-bold'>
                Macbook <span className='text-gray-600'>air</span>
              </h1>
              <p className='w-60 text-gray-700 text-2xl pt-8'>
                The new 15-inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.
              </p>
              <button className='bg-black text-white px-6 py-2 rounded-md mt-4'>Shop Now</button>
              <img className='absolute right-10 bottom-[220px] w-60' src={gay} alt="Macbook" />
            </div>
          </div>
        </section>

        <section className='p-4 items-center justify-center w-full flex gap-[30px]'>
          <div className='rounded-3xl w-[160px] h-[128px] bg-gray-300 flex flex-col items-center justify-center'>
            <h1 className='text-4xl'>📱</h1>
            <h1 className='text-xl font-bold'>Phones</h1>
          </div>
          <div className='rounded-3xl w-[160px] h-[128px] bg-gray-300 flex flex-col items-center justify-center'>
            <h1 className='text-4xl'>⌚</h1>
            <h1 className='text-xl font-bold'>Watches</h1>
          </div>
          <div className='rounded-3xl w-[160px] h-[128px] bg-gray-300 flex flex-col items-center justify-center'>
            <h1 className='text-4xl'>📸</h1>
            <h1 className='text-xl font-bold'>Cameras</h1>
          </div>
          <div className='rounded-3xl w-[160px] h-[128px] bg-gray-300 flex flex-col items-center justify-center'>
            <h1 className='text-4xl'>🎧</h1>
            <h1 className='text-xl font-bold'>Headphones</h1>
          </div>
          <div className='rounded-3xl w-[160px] h-[128px] bg-gray-300 flex flex-col items-center justify-center'>
            <h1 className='text-4xl'>🖥️</h1>
            <h1 className='text-xl font-bold'>Computers</h1>
          </div>
          <div className='rounded-3xl w-[160px] h-[128px] bg-gray-300 flex flex-col items-center justify-center'>
            <h1 className='text-4xl'>🎮</h1>
            <h1 className='text-xl font-bold'>Gaming</h1>
          </div>
        </section>

        {/* <section className='p-6'>
          <div className="flex gap-6 border-b mb-6">
            <button className="pb-2 border-b-2 border-black font-semibold">New Arrival</button>
            <button className="pb-2 text-gray-500">Bestseller</button>
            <button className="pb-2 text-gray-500">Featured Products</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-4 flex flex-col items-center shadow-sm hover:shadow-lg transition"
              >
                <img src={apple} alt={item.name} className="h-40 object-contain mb-4" />
                <h3 className="text-sm font-medium text-center mb-2">{item.name}</h3>
                <p className="text-lg font-bold mb-3">{item.price}</p>
                <button className="bg-black text-white px-4 py-2 rounded-md w-full">Buy Now</button>
              </div>
            ))}
          </div>
        </section> */}
      </main>
    </div>
  )
}

export default Header
