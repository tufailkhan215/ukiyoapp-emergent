import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => (
  <div className="rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden">
    <div className="aspect-video relative overflow-hidden">
      <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
    <div className="p-6">
      <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
      <p className="text-white/50 text-sm mb-4">{service.description}</p>
      <ul className="space-y-2">
        {service.features.map((f, j) => (
          <li key={j} className="text-white/40 text-sm">• {f}</li>
        ))}
      </ul>
    </div>
  </div>
);

const RelatedStudyCard = ({ study }) => (
  <Link 
    to={`/work/${study.slug}`} 
    className="group block rounded-2xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-white/20"
  >
    <div className="aspect-video relative overflow-hidden">
      <img 
        src={study.thumbnailImage} 
        alt={study.title} 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute bottom-4 left-4">
        <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/70">{study.category}</span>
      </div>
    </div>
    <div className="p-6">
      <h4 className="text-lg font-bold text-white mb-2">{study.client}</h4>
      <p className="text-white/50 text-sm line-clamp-2">{study.title}</p>
    </div>
  </Link>
);

export { ServiceCard, RelatedStudyCard };
