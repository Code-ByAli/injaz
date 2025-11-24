import React from 'react';
import { Rocket, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300">
      <div className="footer p-10 max-w-7xl mx-auto">
        <aside>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-secondary-content">
              <Rocket className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">إنجاز</span>
          </div>
          <p className="max-w-xs text-base-content/70">
            شريكك التقني الموثوق لتحويل الأفكار الريادية إلى منتجات SaaS ناجحة.
            <br/>
            نلتزم بالجودة، السرعة، والشفافية.
          </p>
        </aside> 
        <nav>
          <h6 className="footer-title">روابط سريعة</h6> 
          <a className="link link-hover" href="#">الرئيسية</a>
          <a className="link link-hover" href="#services">خدماتنا</a>
          <a className="link link-hover" href="#process">منهجية العمل</a>
          <a className="link link-hover" href="#validator">حلل فكرتك</a>
        </nav> 
        <nav>
          <h6 className="footer-title">تواصل معنا</h6> 
          <a className="link link-hover flex gap-2 items-center">
            <Mail className="w-4 h-4" /> hello@injaz.tech
          </a>
          <span className="text-base-content/70">الرياض، المملكة العربية السعودية</span>
          <button className="btn btn-sm btn-outline mt-2">
            احجز استشارة مجانية
          </button>
        </nav>
        <nav>
             <h6 className="footer-title">تابعنا</h6> 
             <div className="grid grid-flow-col gap-4">
                <a className="btn btn-ghost btn-sm btn-circle"><Twitter className="w-5 h-5" /></a>
                <a className="btn btn-ghost btn-sm btn-circle"><Linkedin className="w-5 h-5" /></a>
                <a className="btn btn-ghost btn-sm btn-circle"><Instagram className="w-5 h-5" /></a>
             </div>
        </nav>
      </div>
      <div className="footer px-10 py-4 border-t border-base-300 bg-base-200 text-base-content border-opacity-50 max-w-7xl mx-auto justify-between">
        <aside className="items-center grid-flow-col">
          <p>© {new Date().getFullYear()} وكالة إنجاز. جميع الحقوق محفوظة.</p>
        </aside>
        <nav className="md:place-self-center justify-self-end">
          <div className="grid grid-flow-col gap-4">
            <a className="link link-hover text-sm">سياسة الخصوصية</a>
            <a className="link link-hover text-sm">شروط الاستخدام</a>
          </div>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;