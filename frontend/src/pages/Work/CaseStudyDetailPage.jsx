import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Quote, Star, CheckCircle, Award } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';
import BeforeAfterSlider from '../../components/common/BeforeAfterSlider';

// Separate component to avoid nested map issue with babel plugin
const ServiceCard = ({ service }) => {
  const features = service.features || [];
  return (
    <div className="group">
      <div className="aspect-video rounded-2xl overflow-hidden mb-6">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
      <p className="text-white/50 text-sm mb-4">{service.description}</p>
      <ul className="space-y-2">
        {features.map((f, j) => (
          <li key={j} className="flex items-start gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
            <span className="text-white/60">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFromBackend, setIsFromBackend] = useState(false);
  
  useEffect(() => {
    const fetchCaseStudy = async () => {
      try {
        // Try fetching from backend API first
        const backendData = await caseStudiesAPI.getCaseStudy(caseStudyId);
        if (backendData) {
          setCaseStudy(caseStudiesAPI.transformCaseStudy(backendData));
          setIsFromBackend(true);
        } else {
          // Fallback to mock data
          const mockData = getCaseStudyBySlug(caseStudyId);
          setCaseStudy(mockData);
          setIsFromBackend(false);
        }
      } catch (err) {
        console.log('Backend unavailable, using mock data');
        // Fallback to mock data
        const mockData = getCaseStudyBySlug(caseStudyId);
        setCaseStudy(mockData);
        setIsFromBackend(false);
      }
      setLoading(false);
    };
    
    fetchCaseStudy();
  }, [caseStudyId]);
  
  if (loading) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </main>
      </PageTransition>
    );
  }
  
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
            
            {/* Stats */}
            {caseStudy.stats && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {caseStudy.stats.map((stat, i) => (
                  <div key={i} className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                    <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
                    <div className="text-white/70 font-medium">{stat.label}</div>
                    <div className="text-white/40 text-sm mt-1">{stat.desc}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* BEFORE/AFTER */}
        <section className="py-24 lg:py-32 border-t border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Transformation)</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Before & After</h2>
              <p className="text-white/50 max-w-xl mx-auto">Drag the slider to see the transformation.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <BeforeAfterSlider
                  beforeImage="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80"
                  afterImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                  beforeLabel="Before"
                  afterLabel="After"
                />
                <h3 className="text-lg font-bold text-white mt-4">Website Redesign</h3>
                <p className="text-white/50 text-sm mt-1">Complete visual transformation</p>
              </div>
              <div>
                <BeforeAfterSlider
                  beforeImage="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80"
                  afterImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                  beforeLabel="Old"
                  afterLabel="New"
                />
                <h3 className="text-lg font-bold text-white mt-4">Analytics Upgrade</h3>
                <p className="text-white/50 text-sm mt-1">From basic to comprehensive</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        {caseStudy.services && (
          <section className="py-24 lg:py-32 border-t border-white/5">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="text-center mb-16">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Services)</span>
                <h2 className="text-4xl md:text-5xl font-black text-white">What We Built</h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-10">
                {caseStudy.services.map((service, i) => (
                  <ServiceCard key={i} service={service} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* GALLERY */}
        <section className="py-24 lg:py-32 border-t border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-16 text-center">(Project Gallery)</span>
            
            <div className="grid md:grid-cols-2 gap-6">
              {caseStudy.galleryImages.slice(0, 4).map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
                  <img src={img} alt={`Gallery ${i+1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        {caseStudy.testimonial && (
          <section className="py-24 lg:py-32 border-t border-white/5">
            <div className="max-w-[900px] mx-auto px-6 lg:px-12">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-12 text-center">(Client Feedback)</span>
              <div className="p-10 rounded-3xl bg-white/[0.02] border border-white/10">
                <Quote className="w-10 h-10 text-white/20 mb-6" />
                <blockquote className="text-2xl md:text-3xl font-medium text-white/90 leading-relaxed mb-8">
                  "{caseStudy.testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img src={caseStudy.testimonial.image} alt={caseStudy.testimonial.author} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-white">{caseStudy.testimonial.author}</div>
                    <div className="text-white/50 text-sm">{caseStudy.testimonial.role}, {caseStudy.testimonial.company}</div>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-24 lg:py-32 border-t border-white/5">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <Award className="w-12 h-12 text-white/40 mx-auto mb-6" />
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
