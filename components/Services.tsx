import React from 'react';
import { Code2, Paintbrush, Database, Rocket, Smartphone, LineChart } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Paintbrush className="w-8 h-8 text-secondary" />,
      title: "تصميم واجهة المستخدم (UI/UX)",
      description: "تصاميم عصرية تركز على تجربة المستخدم وسهولة الاستخدام لضمان انطباع أولي ممتاز."
    },
    {
      icon: <Code2 className="w-8 h-8 text-primary" />,
      title: "تطوير الواجهة الأمامية",
      description: "بناء واجهات تفاعلية سريعة باستخدام React و Tailwind CSS تتوافق مع جميع الأجهزة."
    },
    {
      icon: <Database className="w-8 h-8 text-secondary" />,
      title: "تطوير البنية التحتية",
      description: "قواعد بيانات آمنة وسريعة، وواجهات برمجية (APIs) قوية تتحمل نمو مشروعك المستقبلي."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-primary" />,
      title: "تطبيقات الجوال",
      description: "تحويل مشروع الـ SaaS الخاص بك إلى تطبيق PWA يعمل بكفاءة على الهواتف الذكية."
    },
    {
      icon: <LineChart className="w-8 h-8 text-secondary" />,
      title: "لوحات التحكم",
      description: "بناء لوحات تحكم إدارية (Admin Dashboards) تمكنك من إدارة مشروعك وعملائك بسهولة."
    },
    {
      icon: <Rocket className="w-8 h-8 text-primary" />,
      title: "تجهيز الإطلاق",
      description: "إعداد الخوادم، تهيئة النطاق، وربط بوابات الدفع الإلكتروني لتكون جاهزاً للبيع فوراً."
    }
  ];

  return (
    <section id="services" className="py-24 bg-base-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-base-content">كل ما تحتاجه لإطلاق مشروعك</h2>
          <p className="text-base-content/70 max-w-2xl mx-auto text-lg">
            نقدم حزمة خدمات متكاملة تغطي كل جانب تقني تحتاجه شركتك الناشئة للنجاح.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="card-body">
                <div className="w-14 h-14 rounded-xl bg-base-200 flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="card-title text-xl mb-2 text-base-content">{service.title}</h3>
                <p className="text-base-content/70 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;