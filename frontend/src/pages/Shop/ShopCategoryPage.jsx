import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Workflow, GraduationCap, Bot, Layout } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { 
  shopCategories, 
  automationTemplates, 
  courses, 
  aiAgents
} from '../../data/membershipData';

const ShopCategoryPage = () => {
  const { categorySlug } = useParams();
  
  const category = shopCategories.find(c => c.slug === categorySlug) || shopCategories[0];
  
  const getItems = () => {
    switch (categorySlug) {
      case 'automation-templates':
        return automationTemplates;
      case 'courses':
        return courses;
      case 'ai-agents':
        return aiAgents;
      default:
        return automationTemplates;
    }
  };
  
  const items = getItems();
  
  const iconMap = {
    'Workflow': Workflow,
    'GraduationCap': GraduationCap,
    'Bot': Bot,
    'Layout': Layout
  };
  const CategoryIcon = iconMap[category.icon] || Workflow;

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid={`shop-${categorySlug}-page`}>
        
        {/* HERO */}
        <section className="relative min-h-[50vh] flex items-end overflow-hidden pt-24">
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 w-full">
            <Link 
              to="/membership" 
              className="inline-flex items-center gap-2 text-white/40 hover:text-white/60 transition-colors text-sm mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Membership</span>
            </Link>
            
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                <CategoryIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">
                ({category.itemCount}+ Items)
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">
              {category.name}
            </h1>
            
            <p className="text-lg text-white/50 max-w-xl">{category.description}</p>
          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <div key={item.id} className="group rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    
                    {item.price !== undefined && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
                        <span className="text-sm font-bold text-white">
                          {item.price === 0 ? 'Free' : `$${item.price}`}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-white/90 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-white/50 text-sm mb-4 line-clamp-2">{item.description}</p>
                    
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want Unlimited Access?
            </h2>
            
            <p className="text-white/50 mb-8">
              Get all {category.itemCount}+ {category.name.toLowerCase()} plus our entire library with a membership.
            </p>
            
            <Link
              to="/membership"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
            >
              <span>View Membership Plans</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ShopCategoryPage;
