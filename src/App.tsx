import React, { useState, useRef, useCallback, useEffect } from 'react';
import { toPng } from 'html-to-image';
import { Plus, Trash2, Download, Type, Palette, LayoutTemplate, Check } from 'lucide-react';
import './App.css';

interface SlideData {
  id: string;
  mainTitle: string;
  subTitle: string;
  logoUrl: string;
  theme: 'nebula' | 'slate' | 'forest' | 'royal' | 'clean';
  sTitle: string;
  sText: string;
  wTitle: string;
  wText: string;
  oTitle: string;
  oText: string;
  tTitle: string;
  tText: string;
  sColor: string;
  wColor: string;
  oColor: string;
  tColor: string;
}

const defaultSlide: SlideData = {
  id: '1',
  mainTitle: 'تحليل "SWOT"',
  subTitle: 'أداة مهمة لنجاح مشروعك',
  logoUrl: '/logos/logo-1.png',
  theme: 'nebula',
  sTitle: 'نقاط القوة',
  sText: 'نقاط القوة هي الإمكانات\nوالموارد الداخلية التي يمكنك\nاستخدامها في تعزيز موقفك\nالتنافسي',
  wTitle: 'نقاط الضعف',
  wText: 'نقاط الضعف تشير إلى\nالأشياء التي تفتقدها في\nفريقك أو مواردك وتحتاجها\nللنمو',
  oTitle: 'الفرص',
  oText: 'الفرص هي محاولة للاستفادة\nمن نقاط القوة وحل\nنقاط الضعف بموارد خارجية',
  tTitle: 'التحديات',
  tText: 'تشير التحديات أو التهديدات\nإلى الأشياء الخارجة عن\nإرادتك وقد تمنعك من\nتحقيق أهدافك',
  sColor: '#10b981',
  wColor: '#f59e0b',
  oColor: '#3b82f6',
  tColor: '#ef4444',
};

const THEMES = [
  { id: 'nebula', name: 'شفق البريستيج', class: 'theme-nebula', colors: ['#4f46e5', '#f43f5e'] },
  { id: 'slate', name: 'الحرير الرقمي', class: 'theme-slate', colors: ['#f8fafc', '#ffe4e6'] },
  { id: 'forest', name: 'القيادة الإستراتيجية', class: 'theme-forest', colors: ['#020617', '#10b981'] },
  { id: 'royal', name: 'زجاج السايبر', class: 'theme-royal', colors: ['#09090b', '#fbbf24'] },
  { id: 'clean', name: 'الذكاء العميق', class: 'theme-clean', colors: ['#1e293b', '#020617'] },
];

const LOGOS = [
  '/logos/logo-1.png',
  '/logos/logo-2.png',
  '/logos/logo-3.png',
  '/logos/logo-4.png',
];

export default function App() {
  const [slides, setSlides] = useState<SlideData[]>([defaultSlide]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');
  const [scale, setScale] = useState(0.5);
  
  const canvasRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[currentSlideIndex];

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        const padding = 80;
        const availableWidth = width - padding * 2;
        const availableHeight = height - padding * 2;
        const newScale = Math.min(availableWidth / 1080, availableHeight / 1080);
        setScale(newScale);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const updateSlide = (updates: Partial<SlideData>) => {
    const newSlides = [...slides];
    newSlides[currentSlideIndex] = { ...currentSlide, ...updates };
    setSlides(newSlides);
  };

  const addSlide = () => {
    const newSlide = { ...currentSlide, id: Date.now().toString() };
    setSlides([...slides, newSlide]);
    setCurrentSlideIndex(slides.length);
  };

  const deleteSlide = (index: number) => {
    if (slides.length === 1) return;
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    if (currentSlideIndex >= newSlides.length) {
      setCurrentSlideIndex(newSlides.length - 1);
    }
  };

  const exportImage = useCallback(() => {
    if (canvasRef.current === null) return;
    
    toPng(canvasRef.current, { cacheBust: true, width: 1080, height: 1080, pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `slide-${currentSlideIndex + 1}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Error exporting image:', err);
      });
  }, [currentSlideIndex]);

  return (
    <div className="app-container">
      <div className="main-content-layout">
        {/* Sidebar Controls */}
        <aside className="sidebar">
          {/* ... existing content ... */}
          <header className="sidebar-header">
            <h1 className="app-title">
              <LayoutTemplate className="text-primary" />
              استوديو SWOT العصري
            </h1>
            <p className="app-subtitle">صمم شرائحك باحترافية وسهولة</p>
          </header>

          <nav className="tabs-navigation">
            <button 
              onClick={() => setActiveTab('content')}
              className={`tab-button ${activeTab === 'content' ? 'active' : ''}`}
            >
              <Type size={18} />
              المحتوى
            </button>
            <button 
              onClick={() => setActiveTab('design')}
              className={`tab-button ${activeTab === 'design' ? 'active' : ''}`}
            >
              <Palette size={18} />
              التصميم
            </button>
          </nav>

          <div className="tab-content">
            {activeTab === 'content' && (
              <div className="form-section">
                <div className="input-group">
                  <label className="section-title">العناوين الرئيسية</label>
                  <div className="mb-4">
                    <label className="label">العنوان الرئيسي</label>
                    <input 
                      type="text" 
                      value={currentSlide.mainTitle} 
                      onChange={e => updateSlide({mainTitle: e.target.value})} 
                      className="input-field" 
                    />
                  </div>
                  <div>
                    <label className="label">العنوان الفرعي</label>
                    <input 
                      type="text" 
                      value={currentSlide.subTitle} 
                      onChange={e => updateSlide({subTitle: e.target.value})} 
                      className="input-field" 
                    />
                  </div>
                </div>

                {['s', 'w', 'o', 't'].map((key) => {
                  const titleKey = `${key}Title` as keyof SlideData;
                  const textKey = `${key}Text` as keyof SlideData;
                  const labels: any = { s: 'القوة', w: 'الضعف', o: 'الفرص', t: 'التحديات' };
                  
                  return (
                    <div key={key} className="input-group">
                      <label className="section-title">تحليل {labels[key]}</label>
                      <div className="mb-2">
                        <label className="label">عنوان الفقرة</label>
                        <input 
                          type="text" 
                          value={currentSlide[titleKey] as string} 
                          onChange={e => updateSlide({[titleKey]: e.target.value})} 
                          className="input-field" 
                        />
                      </div>
                      <div>
                        <label className="label">النص التحليلي</label>
                        <textarea 
                          value={currentSlide[textKey] as string} 
                          onChange={e => updateSlide({[textKey]: e.target.value})} 
                          className="input-field textarea-field" 
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'design' && (
              <div className="form-section">
                <label className="section-title">اختر الشعار</label>
                <div className="logo-grid">
                  {LOGOS.map((logo, idx) => (
                    <div 
                      key={idx}
                      className={`logo-option ${currentSlide.logoUrl === logo ? 'selected' : ''}`}
                      onClick={() => updateSlide({ logoUrl: logo })}
                    >
                      <img src={logo} alt={`Logo ${idx + 1}`} className="logo-img-preview" />
                      {currentSlide.logoUrl === logo && <Check size={12} className="absolute top-1 right-1 text-teal-600" />}
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <label className="section-title">الثيمات الاحترافية</label>
                  <div className="theme-grid">
                    {THEMES.map((t) => (
                      <div 
                        key={t.id}
                        className={`theme-card ${currentSlide.theme === t.id ? 'active' : ''}`}
                        onClick={() => updateSlide({ theme: t.id as any })}
                      >
                        <div 
                          className="theme-preview-box" 
                          style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}
                        ></div>
                        <span>{t.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8">
                  <label className="section-title">ألوان العناصر</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['s', 'w', 'o', 't'].map((key) => {
                      const colorKey = `${key}Color` as keyof SlideData;
                      const labels: any = { s: 'S', w: 'W', o: 'O', t: 'T' };
                      return (
                        <div key={key} className="flex items-center gap-2 bg-slate-50 p-2 rounded border">
                          <input 
                            type="color" 
                            value={currentSlide[colorKey] as string} 
                            onChange={e => updateSlide({[colorKey]: e.target.value})}
                            className="w-8 h-8 rounded border-none cursor-pointer"
                          />
                          <span className="text-xs font-bold text-slate-600">{labels[key]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main className="main-area">
          <div className="top-toolbar">
            <div className="slide-counter">
              الشريحة {currentSlideIndex + 1} من {slides.length}
            </div>
            <button onClick={exportImage} className="export-button">
              <Download size={18} />
              تصدير PNG
            </button>
          </div>

          <div ref={containerRef} className="canvas-wrapper">
            <div 
              className="canvas-preview"
              style={{ 
                width: '1080px', 
                height: '1080px',
                transform: `scale(${scale})`,
                transformOrigin: 'center center'
              }}
            >
              <div ref={canvasRef} className={`swot-render-surface theme-${currentSlide.theme}`}>
                {/* Header Logo */}
                <div className="canvas-header">
                  {currentSlide.logoUrl && (
                    <img src={currentSlide.logoUrl} alt="Logo" className="canvas-logo" crossOrigin="anonymous" />
                  )}
                </div>

                {/* Title Section */}
                <div className="canvas-title-group">
                  <h1 className="canvas-main-title" style={{ color: currentSlide.theme === 'clean' ? currentSlide.sColor : 'inherit' }}>
                    {currentSlide.mainTitle}
                  </h1>
                  <p className="canvas-subtitle">{currentSlide.subTitle}</p>
                </div>

                {/* Visual Center */}
                <div className="swot-visual-center">
                  <div className="swot-cell o" style={{ background: currentSlide.oColor }}>
                    <span className="cell-letter">O</span>
                    <span className="cell-label">OPPORTUNITIES</span>
                  </div>
                  <div className="swot-cell t" style={{ background: currentSlide.tColor }}>
                    <span className="cell-letter">T</span>
                    <span className="cell-label">THREATS</span>
                  </div>
                  <div className="swot-cell s" style={{ background: currentSlide.sColor }}>
                    <span className="cell-letter">S</span>
                    <span className="cell-label">STRENGTHS</span>
                  </div>
                  <div className="swot-cell w" style={{ background: currentSlide.wColor }}>
                    <span className="cell-letter">W</span>
                    <span className="cell-label">WEAKNESSES</span>
                  </div>
                </div>

                {/* Content Quadrants */}
                <div className="content-block o">
                  <h3 className="block-title" style={{ color: currentSlide.oColor }}>{currentSlide.oTitle}</h3>
                  <p className="block-text">{currentSlide.oText}</p>
                </div>
                <div className="content-block t">
                  <h3 className="block-title" style={{ color: currentSlide.tColor }}>{currentSlide.tTitle}</h3>
                  <p className="block-text">{currentSlide.tText}</p>
                </div>
                <div className="content-block s">
                  <h3 className="block-title" style={{ color: currentSlide.sColor }}>{currentSlide.sTitle}</h3>
                  <p className="block-text">{currentSlide.sText}</p>
                </div>
                <div className="content-block w">
                  <h3 className="block-title" style={{ color: currentSlide.wColor }}>{currentSlide.wTitle}</h3>
                  <p className="block-text">{currentSlide.wText}</p>
                </div>

                {/* In-Canvas Footer */}
                <div className="canvas-footer">
                  <span className="footer-brand">منصة المستثمر الاقتصادية</span>
                  <span className="footer-url" dir="ltr">al-investor.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Carousel */}
          <div className="bottom-carousel-bar">
            {slides.map((slide, index) => (
              <div 
                key={slide.id} 
                onClick={() => setCurrentSlideIndex(index)}
                className={`slide-thumbnail ${currentSlideIndex === index ? 'active' : ''}`}
              >
                <div 
                  className="w-full h-full opacity-20 absolute inset-0"
                  style={{ 
                    background: currentSlideIndex === index ? 'var(--primary-color)' : 'transparent' 
                  }}
                ></div>
                <span className="thumbnail-title">شريحة {index + 1}</span>
                {slides.length > 1 && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteSlide(index); }}
                    className="delete-slide-btn"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            ))}
            <button onClick={addSlide} className="add-slide-btn">
              <Plus size={24} />
              <span>شريحة جديدة</span>
            </button>
          </div>
        </main>
      </div>

      {/* Modern Footer */}
      <footer className="app-footer">
        <div className="footer-right">منصة المستثمر الاقتصادية</div>
        <div className="footer-left" dir="ltr">al-investor.com</div>
      </footer>
    </div>
  );
}
