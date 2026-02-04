import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { brandActivationsData } from '../../data/caseStudiesData';

const GalleryPage = () => {
  const allItems = [
    ...brandActivationsData.brandShowcase,
    ...brandActivationsData.travelExperience
  ];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid="gallery-page">
        
        {/* HERO */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden pt-24">
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 w-full">
            <div className="text-center">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
                (Brand Gallery)
              </span>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[0.9] tracking-tight mb-8">
                BRAND ACTIVATIONS
              </h1>
              
              <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto">
                A curated collection of brand partnerships and collaborations we have had the privilege to work on.
              </p>
            </div>
          </div>
        </section>

        {/* GALLERY GRID */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {allItems.slice(0, 12).map((item) => (
                <div key={item.name} className="group relative aspect-square overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
                    <span className="text-xs text-white/70">{item.category}</span>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                    <p className="text-white/50 text-sm line-clamp-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Want to Be Featured?
            </h2>
            
            <p className="text-white/50 text-lg mb-8">
              We are always looking for exciting brands and projects to collaborate with. 
            </p>
            
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
            >
              <span>Start a Collaboration</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default GalleryPage;
