import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';

const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const caseStudy = getCaseStudyBySlug(caseStudyId);
  
  if (!caseStudy) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
            <Link to="/work" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Work</span>
            </Link>
          </div>
        </main>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid={`case-study-${caseStudyId}`}>
        
        {/* HERO */}
        <section className="relative h-screen">
          <div className="absolute inset-0">
            <img src={caseStudy.heroImage} alt={caseStudy.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col justify-end max-w-[1400px] mx-auto px-6 lg:px-12 pb-16">
            <Link to="/work" className="inline-flex items-center gap-2 text-white/50 hover:text-white/70 mb-8 text-sm">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Work</span>
            </Link>
            
            <span className="px-4 py-1.5 bg-white/10 rounded-full text-sm text-white/70 inline-block w-fit mb-4">
              {caseStudy.category}
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">
              {caseStudy.client}
            </h1>
            
            <p className="text-xl text-white/60 max-w-3xl">{caseStudy.title}</p>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="py-24 lg:py-32">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 mb-20">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Challenge)</span>
                <p className="text-lg text-white/70 leading-relaxed">{caseStudy.overview.challenge}</p>
              </div>
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Solution)</span>
                <p className="text-lg text-white/70 leading-relaxed">{caseStudy.overview.solution}</p>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-24 lg:py-32 border-t border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-16 text-center">(Project Gallery)</span>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
                <img src={caseStudy.galleryImages[0]} alt="Project 1" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
                <img src={caseStudy.galleryImages[1]} alt="Project 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 lg:py-32 border-t border-white/5">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Start Your Project?
            </h2>
            
            <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors">
              <span>Start a Project</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default CaseStudyDetailPage;
