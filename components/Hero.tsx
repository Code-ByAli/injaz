import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="hero min-h-[90vh] bg-base-100 relative overflow-hidden">
      {/* Background Blobs - Terracotta colored to match Claude */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[5%] w-64 h-64 bg-secondary/30 rounded-full blur-[80px] opacity-60"></div>
        <div className="absolute bottom-[10%] left-[5%] w-80 h-80 bg-secondary/20 rounded-full blur-[100px] opacity-50"></div>
      </div>

      <div className="hero-content text-center z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-base-200 border border-base-300 text-base-content text-sm font-medium mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
            </span>
            نقبل الآن دفعة مشاريع شهر أكتوبر
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight text-base-content">
            من مجرد فكرة إلى <br />
            <span className="text-base-content relative">
               مشروع SaaS متكامل
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-40 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            <br />
            في 30 يوماً فقط
          </h1>

          <p className="py-6 text-lg md:text-xl text-base-content/80 max-w-2xl mx-auto leading-relaxed font-medium">
            نحن لا نكتب الكود فقط، بل نبني شركات ناشئة. فريق متخصص يحول رؤيتك إلى منتج أولي (MVP) جاهز للسوق والاستثمار بأعلى معايير الجودة.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#validator" className="btn btn-primary btn-lg rounded-xl shadow-none hover:shadow-lg transition-all duration-300 group px-8">
              ابدأ رحلتك الآن
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </a>
            <a href="#process" className="btn btn-neutral btn-lg rounded-xl shadow-none hover:bg-base-300 transition-colors">
              كيف نعمل؟
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-base-content/70 text-sm font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>تسليم في الموعد المحدد</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>كود نظيف وقابل للتوسع</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>تصميم واجهات احترافي</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;