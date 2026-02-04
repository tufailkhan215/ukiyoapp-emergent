import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Workflow, GraduationCap, Bot, Layout } from 'lucide-react';

const iconMap = {
  'Workflow': Workflow,
  'GraduationCap': GraduationCap,
  'Bot': Bot,
  'Layout': Layout
};

const CategoryCard = ({ category }) => {
  const Icon = iconMap[category.icon] || Sparkles;
  
  return (
    <Link 
      to={`/shop/${category.slug}`}
      className="group block h-full p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500"
      data-testid={`category-card-${category.id}`}
    >
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
      <p className="text-white/50 text-sm mb-4 line-clamp-2">{category.description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-white/40 text-sm">{category.itemCount}+ items</span>
        <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-300" />
      </div>
    </Link>
  );
};

export default CategoryCard;
