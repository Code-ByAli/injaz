import React, { useState } from 'react';
import { Sparkles, BrainCircuit, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { validateIdea, ValidationResponse } from '../services/geminiService';

const IdeaValidator: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ValidationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await validateIdea(idea);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="validator" className="py-24 bg-base-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-primary/5 blur-[120px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="badge badge-lg badge-primary badge-outline gap-2 mb-6 p-4">
            <Sparkles className="w-4 h-4" />
            <span>مدعوم بالذكاء الاصطناعي</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">هل فكرتك جاهزة للتنفيذ؟</h2>
          <p className="text-base-content/70 text-lg max-w-2xl mx-auto">
            أدخل وصفاً مختصراً لفكرة مشروعك، وسيقوم الذكاء الاصطناعي بتحليل إمكانية تنفيذها كـ MVP خلال 30 يوماً.
          </p>
        </div>

        <div className="card bg-base-200/50 backdrop-blur-xl border border-base-300 shadow-2xl">
          <div className="card-body p-6 md:p-10">
            <form onSubmit={handleAnalyze} className="mb-8">
              <label htmlFor="idea" className="label">
                <span className="label-text font-medium text-lg">اشرح فكرتك (كلما كان الشرح دقيقاً كانت النتيجة أفضل)</span>
              </label>
              <div className="relative">
                <textarea
                  id="idea"
                  rows={4}
                  className="textarea textarea-bordered textarea-lg w-full bg-base-100 focus:textarea-primary resize-none"
                  placeholder="مثال: منصة SaaS لادارة حجوزات صالونات الحلاقة مع نظام تنبيهات عبر الواتساب..."
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={loading || !idea.trim()}
                  className="btn btn-primary absolute left-3 bottom-3"
                >
                  {loading ? <span className="loading loading-spinner"></span> : <BrainCircuit className="w-5 h-5" />}
                  {loading ? 'جاري التحليل...' : 'تحليل الفكرة'}
                </button>
              </div>
              {error && (
                <div role="alert" className="alert alert-error mt-4">
                  <AlertCircle className="w-6 h-6" />
                  <span>{error}</span>
                </div>
              )}
            </form>

            {result && (
              <div className="animate-fade-in space-y-8">
                {/* Score Header */}
                <div className="card bg-base-100 border border-base-200 shadow-sm">
                    <div className="card-body flex-row flex-wrap items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div 
                                className="radial-progress text-primary font-bold text-xl" 
                                style={{ "--value": result.feasibilityScore, "--size": "5rem", "--thickness": "5px" } as React.CSSProperties} 
                                role="progressbar"
                            >
                                {result.feasibilityScore}%
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">نسبة النجاح (30 يوم)</h3>
                                <p className="text-sm opacity-70">
                                    مستوى التعقيد: <span className={`badge ${result.complexityLevel === 'Low' ? 'badge-success' : result.complexityLevel === 'Medium' ? 'badge-warning' : 'badge-error'}`}>{result.complexityLevel}</span>
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 justify-end max-w-xs">
                            {result.techStack.map((tech, i) => (
                                <span key={i} className="badge badge-outline badge-secondary p-3 font-mono">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Feedback Text */}
                <div className="alert alert-info bg-info/10 text-base-content border-info/20 items-start">
                  <Sparkles className="w-6 h-6 mt-1 text-info" />
                  <div>
                    <h3 className="font-bold text-info mb-1">تحليل الخبراء</h3>
                    <div className="text-sm leading-relaxed">{result.feedback}</div>
                  </div>
                </div>

                {/* Weekly Plan Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(result.weeklyPlan).map(([week, plan], index) => (
                     <div key={week} className="card bg-base-100 border border-base-200">
                        <div className="card-body p-5">
                            <h5 className="card-title text-sm opacity-70">الأسبوع {index + 1}</h5>
                            <p className="text-sm">{plan}</p>
                        </div>
                     </div>
                  ))}
                </div>

                <div className="flex justify-center pt-4">
                  <button className="btn btn-success btn-lg text-white shadow-lg shadow-success/20 gap-2">
                    <CheckCircle className="w-6 h-6" />
                    اطلب عرض سعر لهذا المشروع
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IdeaValidator;