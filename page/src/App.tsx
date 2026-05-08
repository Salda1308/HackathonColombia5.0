import { useState, FormEvent } from 'react';
import { 
  Search, 
  ShieldAlert, 
  ShieldCheck, 
  BrainCircuit, 
  FileText, 
  Building2, 
  Activity,
  ArrowRight,
  ChevronRight,
  Gavel,
  Loader2,
  Sparkles,
  Database,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface ContractAlert {
  id: string;
  type: 'structural' | 'semantic';
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
}

interface ContractData {
  id: string;
  entity: string;
  object: string;
  riskScore: number;
  summary: string;
  alerts: ContractAlert[];
}

// --- Mock Data ---
const MOCK_RESULT: ContractData = {
  id: "CO1.REQ.2345678",
  entity: "Gobernación del Atlántico",
  object: "Adquisición de suministros tecnológicos y servicios de mantenimiento para la red departamental de hospitales.",
  riskScore: 85,
  summary: "Se detectan patrones de opacidad significativos en el proceso de selección rápida. La IA ha identificado requisitos técnicos que parecen estar teledirigidos hacia un único proveedor local, además de una ventana de tiempo para presentación de ofertas inusualmente corta para la cuantía del contrato.",
  alerts: [
    {
      id: 'a1',
      type: 'structural',
      title: 'Tiempo por cuantía irregular',
      description: 'El plazo de 48 horas para presentar propuestas en un contrato de $2.5M USD es insuficiente según los estándares de transparencia.',
      severity: 'high'
    },
    {
      id: 'a2',
      type: 'structural',
      title: 'Contratación con proveedor único',
      description: 'El pliego técnico fue solicitado por 5 empresas pero solo una presentó oferta final, sugiriendo barreras de entrada.',
      severity: 'high'
    },
    {
      id: 'a3',
      type: 'semantic',
      title: 'Requisitos técnicos restrictivos',
      description: 'Se exige una certificación específica de ISO que solo una empresa en la región del Caribe posee para este rubro.',
      severity: 'medium'
    },
    {
      id: 'a4',
      type: 'semantic',
      title: 'Inconsistencia en objeto vs selección',
      description: 'El objeto indica "Suministro" pero el proceso se rige bajo normas de "Urgencia Manifiesta" sin justificación de desastre.',
      severity: 'high'
    }
  ]
};

// --- Components ---

function AnimatedWaves() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-slate-50" />
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-[60vh] opacity-20"
        animate={{ 
          y: [10, -10, 10],
          scaleY: [1, 1.05, 1] 
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
          <path 
            fill="#2563eb" 
            d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,117.3C672,117,768,171,864,192C960,213,1056,203,1152,170.7C1248,139,1344,85,1392,58.7L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </motion.div>
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-[55vh] opacity-10"
        animate={{ 
          y: [-15, 15, -15],
          scaleY: [1.1, 1, 1.1] 
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1 
        }}
      >
        <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
          <path 
            fill="#60a5fa" 
            d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,90.7C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'intro' | 'search' | 'loading' | 'results'>('intro');

  const handleAudit = (e: FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('results');
    }, 2000);
  };

  return (
    <div className="min-h-screen relative font-sans selection:bg-brand-100 selection:text-brand-900">
      <AnimatedWaves />
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setStatus('intro')}>
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-600/20">
              <ShieldAlert size={22} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-brand-900 leading-none">SOBAR</h1>
              <p className="text-[10px] uppercase font-bold tracking-widest text-brand-400 mt-1">Intelligence Auditor</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-6 text-sm font-semibold text-slate-500">
              <a href="#" className="hover:text-brand-600 transition-colors">Metodología</a>
              <a href="#" className="hover:text-brand-600 transition-colors">Transparencia</a>
              <a href="#" className="hover:text-brand-600 transition-colors">Casos de Éxito</a>
            </nav>
            <div className="h-6 w-px bg-slate-200" />
            <button className="text-sm font-bold text-brand-600 px-4 py-2 hover:bg-brand-50 rounded-lg transition-colors">
              Iniciar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {/* Phase 1: Intro / Explanation */}
          {status === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto text-center pt-10"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-700 rounded-full text-sm font-bold mb-8"
              >
                <Sparkles size={16} />
                Agente de IA de Próxima Generación
              </motion.div>
              
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                Detectamos la opacidad donde otros solo ven <span className="text-brand-600">datos</span>.
              </h1>
              
              <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                SOBAR utiliza algoritmos de procesamiento de lenguaje natural y análisis estructural para auditar contratos públicos en tiempo real, identificando riesgos de corrupción antes de que ocurran.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  { icon: Database, title: "Data Mining", desc: "Escaneo profundo de SECOP II." },
                  { icon: BrainCircuit, title: "Detección Semántica", desc: "IA que 'entiende' pliegos trampa." },
                  { icon: ShieldCheck, title: "Verificación en Ley", desc: "Tiempos, cuantías y proveedores." }
                ].map((item, i) => (
                  <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-slate-50 text-brand-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                      <item.icon size={24} />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setStatus('search')}
                className="group bg-brand-600 hover:bg-brand-900 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-brand-600/30 flex items-center gap-3 mx-auto"
              >
                Acceder al Dashboard
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <ArrowRight size={24} />
                </motion.div>
              </button>
            </motion.div>
          )}

          {/* Phase 2: Search */}
          {status === 'search' && (
            <motion.div
              key="search"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto pt-20"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">¿Qué contrato deseas auditar hoy?</h2>
                <p className="text-slate-500">Ingresa cualquier identificador oficial o enlace directo para que GobIA lo analice.</p>
              </div>

              <form onSubmit={handleAudit} className="max-w-2xl mx-auto">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    autoFocus
                    placeholder="ID: CO1.REQ.2345678"
                    className="block w-full pl-16 pr-44 py-6 bg-white border-2 border-slate-200 rounded-3xl shadow-lg focus:ring-4 focus:ring-brand-600/5 focus:border-brand-600 transition-all outline-none text-xl font-medium text-slate-700 placeholder:text-slate-300"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-3 bottom-3 bg-brand-600 hover:bg-brand-900 text-white px-8 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg shadow-brand-600/20"
                  >
                    Auditar Ahora
                    <Sparkles size={16} />
                  </button>
                </div>
                
                <div className="mt-8 flex items-center justify-center gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Búsquedas Recientes:</span>
                  <div className="flex gap-2">
                    {['CO1.REQ.2345', 'CO1.PRE.9912', 'CO1.AD.8821'].map(id => (
                      <button 
                        key={id}
                        type="button"
                        onClick={() => setQuery(id)}
                        className="text-xs font-bold px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-500 hover:border-brand-400 hover:text-brand-600 transition-all"
                      >
                        {id}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </motion.div>
          )}

          {/* Phase 3: Loading */}
          {status === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="relative w-32 h-32 mb-10">
                <motion.div 
                  className="absolute inset-0 border-[6px] border-brand-100 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-0 border-[6px] border-t-brand-600 border-r-transparent border-b-transparent border-l-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-brand-600">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotateY: [0, 180, 360]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <BrainCircuit size={48} strokeWidth={2} />
                  </motion.div>
                </div>
              </div>
              <motion.h3 
                className="text-2xl font-black text-slate-900"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                Iniciando Heurística Forense...
              </motion.h3>
              <p className="text-slate-500 mt-4 max-w-sm mx-auto">
                Validando historial de proveedores, analizando plazos de respuesta y detectando barreras técnicas invisibles.
              </p>
            </motion.div>
          )}

          {/* Phase 4: Results */}
          {status === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Back button */}
              <div className="lg:col-span-12">
                <button 
                  onClick={() => setStatus('search')}
                  className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-brand-600 transition-colors"
                >
                  <History size={16} />
                  Volver a la búsqueda
                </button>
              </div>

              {/* Panel Izquierdo: Resumen */}
              <div className="lg:col-span-5 space-y-6">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="bg-white/90 backdrop-blur-md rounded-[2.5rem] border border-slate-200 p-10 shadow-2xl shadow-slate-200/50 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[4rem] -z-10" />
                  
                  <div className="flex items-start justify-between mb-10">
                    <div className="bg-brand-50 p-4 rounded-3xl text-brand-600">
                      <Building2 size={32} />
                    </div>
                    <div className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm ${
                      MOCK_RESULT.riskScore > 70 ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    }`}>
                      {MOCK_RESULT.riskScore > 70 ? '⚠️ Alerta de Riesgo' : '✅ Proceso Estable'}
                    </div>
                  </div>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-2">
                      <div className="h-px flex-1 bg-slate-100" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{MOCK_RESULT.id}</span>
                      <div className="h-px flex-1 bg-slate-100" />
                    </div>
                    <h3 className="text-sm font-black text-brand-600 uppercase tracking-[0.1em]">{MOCK_RESULT.entity}</h3>
                    <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                      {MOCK_RESULT.object}
                    </h2>
                  </div>

                  <div className="bg-slate-50/50 rounded-3xl p-8 border border-white">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-red-400 blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
                        <div className="relative flex items-center justify-center">
                          <svg className="w-28 h-28 transform -rotate-90">
                            <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                            <motion.circle
                              cx="56"
                              cy="56"
                              r="50"
                              stroke="currentColor"
                              strokeWidth="10"
                              fill="transparent"
                              strokeDasharray={314.159}
                              initial={{ strokeDashoffset: 314.159 }}
                              animate={{ strokeDashoffset: 314.159 - (314.159 * MOCK_RESULT.riskScore) / 100 }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              className={`${MOCK_RESULT.riskScore > 70 ? 'text-red-500' : 'text-emerald-500'}`}
                            />
                          </svg>
                          <span className={`absolute text-3xl font-black ${MOCK_RESULT.riskScore > 70 ? 'text-red-500' : 'text-emerald-500'}`}>
                            {MOCK_RESULT.riskScore}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-2 text-brand-600">
                          <BrainCircuit size={18} strokeWidth={2.5} />
                          <span className="text-xs font-black uppercase tracking-widest">Dictamen GobIA</span>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed font-medium italic">
                          "{MOCK_RESULT.summary}"
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <button className="bg-slate-900 border-2 border-slate-900 text-white py-4 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10">
                      <FileText size={18} />
                      Informe PDF
                    </button>
                    <button className="bg-white border-2 border-slate-200 text-slate-700 py-4 rounded-2xl font-bold text-sm hover:border-brand-600 hover:text-brand-600 transition-all flex items-center justify-center gap-2">
                       Compartir
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6">
                    <div className="text-brand-600 mb-4">
                      <Database size={20} />
                    </div>
                    <div className="text-2xl font-bold text-slate-900 tracking-tight">1.2k</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Pliegos Comparados</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-3xl p-6">
                    <div className="text-amber-500 mb-4">
                      <ShieldCheck size={20} />
                    </div>
                    <div className="text-2xl font-bold text-slate-900 tracking-tight">98%</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Precisión de Hallazgo</div>
                  </div>
                </div>
              </div>

              {/* Panel Derecho: Alertas Detalladas */}
              <div className="lg:col-span-7 space-y-10">
                {/* Alertas Estructurales */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center shadow-sm">
                      <Gavel size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">Alertas Estructurales</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inconsistencias en Procesos y Cuantías</p>
                    </div>
                  </div>
                  <div className="grid gap-4">
                    {MOCK_RESULT.alerts.filter(a => a.type === 'structural').map((alert) => (
                      <div key={alert.id}>
                        <AlertCard alert={alert} />
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Alertas IA */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center shadow-sm">
                      <BrainCircuit size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">Hallazgos Semánticos (IA)</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Teledirección y Barreras de Entrada</p>
                    </div>
                  </div>
                  <div className="grid gap-4">
                    {MOCK_RESULT.alerts.filter(a => a.type === 'semantic').map((alert) => (
                      <div key={alert.id}>
                        <AlertCard alert={alert} />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-40 border-t border-slate-200 bg-white/50 backdrop-blur-sm py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-slate-400">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <ShieldAlert className="text-brand-600" size={24} />
              <span className="font-black text-slate-700 text-xl tracking-tight">SOBAR</span>
            </div>
            <p className="text-sm max-w-sm leading-relaxed mb-8">
              Herramienta de auditoría ciudadana potenciada por IA para fortalecer la transparencia en la contratación pública de Colombia.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="text-slate-500 hover:text-brand-600 font-bold text-xs uppercase tracking-widest">{social}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-black text-slate-800 text-sm uppercase tracking-widest mb-6">Recursos</h4>
            <ul className="text-sm space-y-4 font-medium">
              <li><a href="#" className="hover:text-brand-600 transition-colors">API Docs</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">DataSet</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Metodología IA</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-800 text-sm uppercase tracking-widest mb-6">Legal</h4>
            <ul className="text-sm space-y-4 font-medium">
              <li><a href="#" className="hover:text-brand-600 transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Términos</a></li>
              <li><a href="#" className="hover:text-brand-600 transition-colors">Créditos</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
          <span>© 2026 SOBAR Intelligence</span>
          <span>Tecnología hecha en Colombia 🇨🇴</span>
        </div>
      </footer>
    </div>
  );
}

function AlertCard({ alert }: { alert: ContractAlert }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="bg-white border border-slate-100 rounded-3xl p-6 hover:border-brand-600/20 transition-all group shadow-sm hover:shadow-xl hover:shadow-brand-600/5 cursor-pointer"
    >
      <div className="flex items-start gap-6">
        <div className="relative pt-1">
          <div className={`h-4 w-4 rounded-full ring-8 ring-slate-50 ${
            alert.severity === 'high' ? 'bg-red-500 ring-red-50' : 
            alert.severity === 'medium' ? 'bg-amber-500 ring-amber-50' : 
            'bg-blue-500 ring-blue-50'
          }`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-slate-900 text-lg group-hover:text-brand-600 transition-colors leading-tight">{alert.title}</h4>
            <div className="bg-slate-50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="text-brand-600" size={16} />
            </div>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">{alert.description}</p>
          
          <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Gravedad:</span>
               <span className={`text-[10px] font-black uppercase tracking-widest ${
                 alert.severity === 'high' ? 'text-red-500' : 
                 alert.severity === 'medium' ? 'text-amber-500' : 
                 'text-blue-500'
               }`}>{alert.severity}</span>
            </div>
            <button className="text-[10px] font-black text-brand-600 uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
              Ver detalle legal
              <ArrowRight size={10} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
