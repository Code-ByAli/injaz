import React from 'react';
import { Calendar, Code, Laptop, Rocket } from 'lucide-react';

const ProcessTimeline: React.FC = () => {
  const steps = [
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "الأسبوع الأول: التخطيط والتصميم",
      description: "تحليل المتطلبات، رسم رحلة المستخدم (User Flow)، وتصميم واجهات UI/UX عالية الدقة.",
      color: "text-primary"
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "الأسبوع الثاني: التطوير الأساسي",
      description: "بناء هيكل قاعدة البيانات، تطوير الواجهة الخلفية (Backend)، وربط الوظائف الرئيسية.",
      color: "text-secondary"
    },
    {
      icon: <Laptop className="w-5 h-5" />,
      title: "الأسبوع الثالث: ربط الواجهات والخدمات",
      description: "تطوير الواجهة الأمامية (Frontend)، ربط بوابات الدفع، والبريد الإلكتروني.",
      color: "text-accent"
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      title: "الأسبوع الرابع: الاختبار والإطلاق",
      description: "اختبارات الجودة (QA)، إصلاح الأخطاء، رفع المشروع على الخوادم، والإطلاق الرسمي.",
      color: "text-success"
    }
  ];

  return (
    <section id="process" className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">خارطة طريق الـ 30 يوماً</h2>
          <p className="text-base-content/70 max-w-2xl mx-auto text-lg">
            منهجية عمل مدروسة تضمن السرعة والجودة دون تنازلات.
          </p>
        </div>

        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
          {steps.map((step, index) => (
            <li key={index}>
              {index !== 0 && <hr className="bg-base-300" />}
              
              <div className="timeline-middle">
                <div className={`w-10 h-10 rounded-full bg-base-100 border-2 border-base-300 flex items-center justify-center shadow-sm ${step.color}`}>
                   {step.icon}
                </div>
              </div>
              
              <div className={`timeline-${index % 2 === 0 ? 'start' : 'end'} md:text-${index % 2 === 0 ? 'end' : 'start'} mb-10 md:px-4`}>
                <div className="card bg-base-100 shadow-lg border border-base-300">
                    <div className="card-body p-6">
                        <time className="font-mono italic text-xs opacity-60">الأسبوع {index + 1}</time>
                        <div className="text-lg font-bold text-base-content">{step.title}</div>
                        <p className="text-base-content/70">{step.description}</p>
                    </div>
                </div>
              </div>
              
              {index !== steps.length - 1 && <hr className="bg-base-300" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProcessTimeline;