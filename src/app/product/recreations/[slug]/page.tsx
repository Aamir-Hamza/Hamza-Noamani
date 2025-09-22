'use client';
import { recreationsCatalogue } from '@/data/recreationsCatalogue';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

export default function RecreationProductPage({ params }: { params: { slug: string } }) {
  const product = recreationsCatalogue.find(p => p.slug === params.slug);
  if (!product) return notFound();

  // Get all unique fragrances for the current brand
  const brandFragrances = Array.from(new Set(
    recreationsCatalogue
      .filter(p => p.brand === product.brand)
      .flatMap(p => p.fragrances)
  ));

  const images = product.images && product.images.length > 0 ? product.images : ['/boxs.png'];
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedFragrance, setSelectedFragrance] = useState(brandFragrances[0] || '');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-white py-10 px-2 md:px-12 flex flex-col md:flex-row gap-12 max-w-7xl mx-auto">
      {/* Left: Thumbnails + Main Image */}
      <div className="flex flex-col md:flex-row gap-8 md:w-1/2 items-center">
        {/* Thumbnails */}
        <div className="flex md:flex-col gap-3 md:mr-2">
          {images.map((img, idx) => (
            <button
              key={img+idx}
              className={`border-2 rounded-lg overflow-hidden w-16 h-16 flex items-center justify-center bg-white transition-all shadow-sm hover:shadow-lg ${selectedImg === idx ? 'ring-2 ring-pink-500 border-pink-500' : 'border-gray-200 hover:ring-2 hover:ring-gray-300'}`}
              onClick={() => setSelectedImg(idx)}
              aria-label={`Show image ${idx+1}`}
            >
              <Image src={img} alt={product.name + ' thumbnail'} width={64} height={64} className="object-contain w-full h-full" />
            </button>
          ))}
        </div>
        {/* Main Image */}
        <div className="w-full max-w-md aspect-square bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center rounded-xl overflow-hidden shadow-2xl border border-gray-100">
          <Image
            src={images[selectedImg]}
            alt={product.name}
            width={400}
            height={400}
            className="object-contain w-full h-full drop-shadow-xl"
            priority
          />
        </div>
      </div>
      {/* Right: Product Details */}
      <div className="flex-1 max-w-xl mx-auto flex flex-col gap-6">
        <div className="uppercase text-xs tracking-widest font-semibold text-gray-500 mb-1">Inspired By</div>
        <h1 className="text-3xl md:text-4xl font-serif font-extrabold text-gray-900 mb-1 tracking-tight uppercase leading-tight">{product.name}</h1>
        <div className="text-base font-semibold text-gray-700 mb-2 uppercase tracking-wider">{product.brand}</div>
        <div className="text-2xl font-bold text-pink-600 mb-4 tracking-wide">AED {product.price}</div>
        <div className="flex flex-col gap-4 mb-4">
          <div>
            <label className="block text-xs font-semibold mb-1 uppercase tracking-wider">Volume:</label>
            <select className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-pink-400 outline-none">
              <option>100ml</option>
              <option>50ml</option>
              <option>25ml</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1 uppercase tracking-wider">Fragrance:</label>
            {/* Custom Dropdown Start */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                className={`w-full flex justify-between items-center px-4 py-2 rounded-xl border-2 border-pink-400 bg-white/60 backdrop-blur-md shadow-lg font-semibold text-gray-900 transition-all focus:ring-2 focus:ring-pink-400 outline-none hover:border-gold-400 hover:shadow-2xl`}
                onClick={() => setDropdownOpen((open) => !open)}
              >
                <span>{selectedFragrance || 'Select Fragrance'}</span>
                <svg className={`ml-2 w-5 h-5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </button>
              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-full z-20 bg-white/80 backdrop-blur-xl border-2 border-pink-300 rounded-xl shadow-2xl max-h-60 overflow-y-auto animate-fadeInDown" style={{top: '100%'}}>
                  {brandFragrances.map((f, i) => (
                    <button
                      key={f + i}
                      className={`w-full text-left px-4 py-2 font-medium transition-all hover:bg-pink-100 hover:text-pink-700 ${selectedFragrance === f ? 'bg-pink-50 text-pink-600 font-bold' : 'text-gray-900'}`}
                      onClick={() => { setSelectedFragrance(f); setDropdownOpen(false); }}
                    >
                      {f}
                    </button>
              ))}
                </div>
              )}
            </div>
            {/* Custom Dropdown End */}
          </div>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Quantity:</span>
            <button onClick={()=>setQuantity(q=>Math.max(1,q-1))} className="w-8 h-8 rounded-full border flex items-center justify-center text-lg font-bold hover:bg-gray-100">-</button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <button onClick={()=>setQuantity(q=>q+1)} className="w-8 h-8 rounded-full border flex items-center justify-center text-lg font-bold hover:bg-gray-100">+</button>
          </div>
        </div>
        <div className="flex flex-col gap-3 mt-2">
          {/* Removed Add to Cart and Buy It Now buttons as per request */}
        </div>
        <div className="mt-8 divide-y divide-gray-200 border-t border-b">
          <details className="py-3 group">
            <summary className="font-semibold cursor-pointer flex items-center justify-between group-open:text-pink-600 transition-colors">Disclaimer <span className="ml-2">+</span></summary>
            <div className="text-sm text-gray-500 mt-2">This is a demo disclaimer for the product.</div>
          </details>
          <details className="py-3 group">
            <summary className="font-semibold cursor-pointer flex items-center justify-between group-open:text-pink-600 transition-colors">Shipping & Returns <span className="ml-2">+</span></summary>
            <div className="text-sm text-gray-500 mt-2">Shipping and returns policy goes here.</div>
          </details>
        </div>
      </div>
    </div>
  );
} 