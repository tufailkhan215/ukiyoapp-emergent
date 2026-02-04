import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Check } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { MarbleCanvas, RevealText, FadeInStagger } from '../../components/common/AnimationHelpers';
import { getCaseStudyBySlug, getAllCaseStudies } from '../../data/caseStudiesData';

const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const caseStudy = getCaseStudyBySlug(caseStudyId);
  
  if (!caseStudy) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen relative flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
            <p className="text-white/50 mb-8">The requested case study does not exist.</p>
            <Link to="/work" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Work</span>
            </Link>
          </div>
        </main>
      </PageTransition>
    );
  }
  
  const relatedStudies = (caseStudy.relatedCaseStudies || [])
    .map(slug => getCaseStudyBySlug(slug))
    .filter(Boolean);

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid={`case-study-${caseStudyId}`}>
        <MarbleCanvas />
        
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
            
            <div className="flex items-center gap-4 mb-3">
              <span className="px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/70 border border-white/10">
                {caseStudy.category}
              </span>
              <span className="text-white/40 text-sm">{caseStudy.industry}</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-4">
              {caseStudy.client}
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 max-w-3xl">{caseStudy.title}</p>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="relative py-24 lg:py-32">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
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
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {caseStudy.stats.map((stat, i) => (
                <div key={i} className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                  <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
                  <div className="text-white/70 font-medium mb-1">{stat.label}</div>
                  <div className="text-white/40 text-sm">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPECTATIONS & OUTCOMES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                  Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Expectations</span>
                </h2>
                <ul className="space-y-4">
                  {caseStudy.expectations.map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-white/70">
                      <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-white/50">{i + 1}</span>
                      <span className="pt-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                  Delivered <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Outcomes</span>
                </h2>
                <ul className="space-y-4">
                  {caseStudy.outcomes.map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-white/70">
                      <span className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-emerald-400" />
                      </span>
                      <span className="pt-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Services Provided)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Delivered</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudy.services.map((service, i) => (
                <div key={i} className="rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden">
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
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-16 text-center">(Project Gallery)</span>
            
            <div className="grid md:grid-cols-2 gap-6">
              {caseStudy.galleryImages.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
                  <img src={img} alt={`${caseStudy.client} project ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        {caseStudy.testimonial && (
          <section className="relative py-24 lg:py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="max-w-[900px] mx-auto px-6 lg:px-12 relative z-10 text-center">
              <Quote className="w-16 h-16 text-white/10 mx-auto mb-8" />
              
              <blockquote className="text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed mb-8">
                &ldquo;{caseStudy.testimonial.quote}&rdquo;
              </blockquote>
              
              <div className="flex items-center justify-center gap-4">
                <img src={caseStudy.testimonial.image} alt={caseStudy.testimonial.author} className="w-14 h-14 rounded-full object-cover" />
                <div className="text-left">
                  <div className="text-white font-semibold">{caseStudy.testimonial.author}</div>
                  <div className="text-white/50 text-sm">{caseStudy.testimonial.role}, {caseStudy.testimonial.company}</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* RELATED */}
        {relatedStudies.length > 0 && (
          <section className="relative py-24 lg:py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Related Work)</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">More Case Studies</h2>
                </div>
                <Link to="/work" className="hidden md:inline-flex items-center gap-2 text-white/60 hover:text-white">
                  <span>View All</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {relatedStudies.map((cs, i) => (
                  <Link key={cs.id} to={`/work/${cs.slug}`} className="group block rounded-2xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-white/20">
                    <div className="aspect-video relative overflow-hidden">
                      <img src={cs.thumbnailImage} alt={cs.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/70">{cs.category}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-lg font-bold text-white mb-2">{cs.client}</h4>
                      <p className="text-white/50 text-sm line-clamp-2">{cs.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Your Project?</span>
            </h2>
            
            <p className="text-white/50 text-lg mb-8">
              Let&apos;s discuss how we can help transform your brand and drive results.
            </p>
            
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
