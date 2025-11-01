import React, { useEffect, useMemo, useState, useRef } from 'react'
import { ShieldCheck, Award, HeartHandshake, Sparkles, Gem } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductList from './components/ProductList'
import ProductCard from './components/ProductCard'
import WishlistDrawer from './components/WishlistDrawer'
import ProductModal from './components/ProductModal'

export default function App(){
  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState(true)
  const [search,setSearch]=useState('')
  const [category,setCategory]=useState('all')
  const [sort,setSort]=useState('none')
  const [selected,setSelected]=useState(null)
  const [modalOpen,setModalOpen]=useState(false)
  const [wishOpen,setWishOpen]=useState(false)
  const productsSectionRef = useRef(null)

  useEffect(()=>{
    setLoading(true)
    // fetch(import.meta.env.VITE_API_URL)
    fetch('https://69048d076b8dabde49642ef7.mockapi.io/api/jewel/product')
      .then(r=>r.json()).then(data=>{
        const mapped = data.map(d=>({ id:String(d.id), name:d.name||d.title||'Untitled', price:Number(d.price||Math.floor(Math.random()*50000)+1000), category:d.category||d.type||'ring', image:d.image||`https://picsum.photos/seed/${d.id}/600/400`, description:d.description||'Exquisite handcrafted piece.' }))
        setProducts(mapped)
      }).catch(console.error).finally(()=>setLoading(false))
  },[])

  const categories = useMemo(()=>['all',...new Set(products.map(p=>p.category).filter(Boolean))],[products])
  const availableCategories = useMemo(()=>[...new Set(products.map(p=>p.category).filter(Boolean))],[products])
  
  const filtered = useMemo(()=>{
    let list = products
    if(category!=='all') {
      // Exact match based on API categories
      list = list.filter(p=> {
        const pCat = (p.category?.toLowerCase() || '').trim()
        const filterCat = (category?.toLowerCase() || '').trim()
        return pCat === filterCat
      })
    }
    if(search) list = list.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()))
    if(sort==='low') list = list.slice().sort((a,b)=>a.price-b.price)
    if(sort==='high') list = list.slice().sort((a,b)=>b.price-a.price)
    return list
  },[products,category,search,sort])

  const openProduct = (p)=>{ setSelected(p); setModalOpen(true) }

  // Add filter change handlers that also scroll to products
  const handleFilterCategory = (filterCat) => {
    if (category !== filterCat) setCategory(filterCat);
    // Always scroll to products section
    if (productsSectionRef.current) {
      setTimeout(() => {
        productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80);
    }
  };
  const handleSortChange = (newSort) => {
    if (sort !== newSort) setSort(newSort);
    // Always scroll to products section
    if (productsSectionRef.current) {
      setTimeout(() => {
        productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80);
    }
  };

  const newArrivals = useMemo(() => {
    return products.slice().sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 4)
  }, [products])

  const shopByCategory = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category))].filter(c => c !== 'all')
    return uniqueCategories.map(cat => ({
      name: cat,
      count: products.filter(p => p.category === cat).length,
      image: products.find(p => p.category === cat)?.image || 'https://picsum.photos/seed/category/400/300'
    }))
  }, [products])

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header 
        search={search}
        onSearch={setSearch} 
        openWishlist={()=>setWishOpen(true)} 
        onCategorySelect={(cat) => handleFilterCategory(cat)}
        categories={availableCategories}
      />
      <main className='max-w-6xl mx-auto p-3 sm:p-4 md:p-6'>
        {/* Hero Section */}
        <section className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 sm:mb-8'>
          <div className='md:col-span-2 bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-600 text-white rounded-lg p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-lg'>
            {/* Decorative Elements */}
            <div className='absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl'></div>
            <div className='absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 blur-2xl'></div>
            
            {/* Content */}
            <div className='relative z-10'>
              <div className='flex items-center gap-2 mb-4'>
                <Sparkles className='w-6 h-6 sm:w-7 sm:h-7 text-yellow-300 animate-pulse' />
                <Gem className='w-5 h-5 sm:w-6 sm:h-6 text-yellow-200' />
              </div>
              <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-3 leading-tight'>
                Lab-Grown Diamonds & Fine Jewellery
              </h1>
              <p className='text-base sm:text-lg md:text-xl opacity-95 mb-4 leading-relaxed'>
                Crafting sustainable elegance with certified lab-grown diamonds. Explore our exquisite collections from Ichapore, Surat.
              </p>
              <div className='flex flex-wrap gap-2 mt-6'>
                <span className='px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium'>
                  🌱 Sustainable
                </span>
                <span className='px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium'>
                  💎 IGI Certified
                </span>
                <span className='px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium'>
                  ⚡ Renewable Energy
                </span>
              </div>
            </div>
          </div>
          <div className='bg-white rounded-lg p-3 sm:p-4 shadow'>
            <h3 className='font-semibold mb-2 text-sm sm:text-base'>Filter</h3>
            <div className='space-y-2'>
              <label className='block text-xs sm:text-sm'>Category</label>
              <div className='flex flex-wrap gap-1.5 sm:gap-2'>{categories.map(c=>(<button key={c} onClick={()=>handleFilterCategory(c)} className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm ${category===c?'bg-indigo-600 text-white':'bg-gray-100'}`}>{c}</button>))}</div>
              <div className='mt-3'><label className='block text-xs sm:text-sm'>Sort</label>
                <select value={sort} onChange={e=>handleSortChange(e.target.value)} className='border rounded px-2 py-1 w-full text-xs sm:text-sm'>
                  <option value='none'>None</option>
                  <option value='low'>Price: Low → High</option>
                  <option value='high'>Price: High → Low</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Category Section */}
        <section className='mb-6 sm:mb-8'>
          <h2 className='text-xl sm:text-2xl font-bold mb-3 sm:mb-4'>Shop by Category</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
            {shopByCategory.map((cat, idx) => (
              <button 
                key={idx} 
                onClick={() => handleFilterCategory(cat.name)}
                className='bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden group'
              >
                <img src={cat.image} alt={cat.name} className='w-full h-48 object-cover group-hover:scale-105 transition-transform' />
                <div className='p-4'>
                  <h3 className='font-semibold capitalize'>{cat.name}</h3>
                  <p className='text-sm text-gray-500'>{cat.count} items</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* New Arrivals Section */}
        {!loading && newArrivals.length > 0 && (
          <section className='mb-6 sm:mb-8'>
            <h2 className='text-xl sm:text-2xl font-bold mb-3 sm:mb-4'>New Arrivals</h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4'>
              {newArrivals.map(product => (
                <ProductCard key={product.id} product={product} openProduct={openProduct} />
              ))}
            </div>
          </section>
        )}

        {/* Products Listing Section */}
        <section ref={productsSectionRef} className='mb-6 sm:mb-8'>
          <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4 gap-2'>
            <h2 className='text-xl sm:text-2xl font-semibold'>All Products</h2>
            <div className='text-xs sm:text-sm text-gray-600'>Found {filtered.length} items</div>
          </div>
          <ProductList products={filtered} loading={loading} openProduct={openProduct} />
        </section>

        {/* About Us Section */}
        <section className='bg-gradient-to-br from-white to-gray-50 rounded-lg p-6 sm:p-8 md:p-10 mb-4 sm:mb-6 shadow-sm'>
          <div className='max-w-4xl mx-auto'>
            {/* Header */}
            <div className='text-center mb-8'>
              <h3 className='text-2xl sm:text-3xl font-bold text-gray-900 mb-3'>About Us</h3>
              <div className='w-24 h-1 bg-gradient-to-r from-indigo-600 to-indigo-400 mx-auto rounded-full'></div>
            </div>

            {/* Main Content */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8'>
              <div>
                <h4 className='text-lg font-semibold text-gray-900 mb-3'>Our Story</h4>
                <p className='text-sm sm:text-base text-gray-600 leading-relaxed mb-4'>
                  Based in Ichapore, Surat, we are pioneers in the lab-grown diamond industry, combining advanced technology with traditional craftsmanship. Our state-of-the-art facilities utilize renewable energy sources to cultivate diamonds that are chemically, physically, and optically identical to mined diamonds.
                </p>
                <p className='text-sm sm:text-base text-gray-600 leading-relaxed'>
                  Every diamond we create undergoes rigorous quality assurance and is certified by internationally recognized laboratories including IGI (International Gemological Institute), ensuring authenticity and brilliance.
                </p>
              </div>
              
              <div>
                <h4 className='text-lg font-semibold text-gray-900 mb-3'>Our Commitment</h4>
                <p className='text-sm sm:text-base text-gray-600 leading-relaxed mb-4'>
                  We are committed to sustainability and excellence. Our lab-grown diamonds are created using renewable energy, making them an ethical and environmentally responsible choice without compromising on quality or beauty.
                </p>
                <p className='text-sm sm:text-base text-gray-600 leading-relaxed'>
                  From our manufacturing facility in Surat, we bring you a diverse range of lab-grown diamonds in various cuts, colors, and sizes, each crafted to meet the highest international standards.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-gray-200'>
              <div className='text-center'>
                <div className='w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                  <ShieldCheck className='w-6 h-6 text-indigo-600' />
                </div>
                <h5 className='font-semibold text-gray-900 mb-1 text-sm sm:text-base'>IGI Certified</h5>
                <p className='text-xs sm:text-sm text-gray-600'>Internationally certified quality</p>
              </div>
              
              <div className='text-center'>
                <div className='w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                  <Award className='w-6 h-6 text-indigo-600' />
                </div>
                <h5 className='font-semibold text-gray-900 mb-1 text-sm sm:text-base'>Sustainable Production</h5>
                <p className='text-xs sm:text-sm text-gray-600'>Renewable energy powered</p>
              </div>
              
              <div className='text-center'>
                <div className='w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                  <HeartHandshake className='w-6 h-6 text-indigo-600' />
                </div>
                <h5 className='font-semibold text-gray-900 mb-1 text-sm sm:text-base'>Ethical Sourcing</h5>
                <p className='text-xs sm:text-sm text-gray-600'>Conflict-free & responsible</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ProductModal product={selected} open={modalOpen} onOpenChange={setModalOpen} />
      <WishlistDrawer open={wishOpen} onClose={()=>setWishOpen(false)} />
    </div>
  )
}
