import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Cpu, 
  Zap, 
  Layers, 
  MessageSquare, 
  Code2, 
  ArrowRight,
  Github,
  Twitter,
  ExternalLink,
  BookOpen,
  X,
  Sparkles,
  Menu
} from "lucide-react";

const Section = ({ id, title, children, icon: Icon }: { id: string, title: string, children: React.ReactNode, icon: any }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-12 sm:mb-16 p-5 sm:p-8 bg-brand-card rounded-2xl border border-emerald-100 shadow-xl relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-emerald-600">
      <Icon className="w-24 h-24 sm:w-32 sm:h-32" />
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-50 rounded-lg text-brand-primary">
          <Icon size={24} />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-brand-primary tracking-tight">{title}</h2>
      </div>
      <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
        {children}
      </div>
    </div>
  </motion.section>
);

export default function App() {
  const [showSources, setShowSources] = useState(false);
  const [activeSourceTab, setActiveSourceTab] = useState<'origin' | 'differences' | 'github'>('origin');
  const [activeTool, setActiveTool] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = ['Definición', 'Herramientas', 'Paradigma', 'Conclusión'];

  return (
    <div className="min-h-screen selection:bg-brand-accent/30 selection:text-brand-accent relative">
      {/* Floating Circular Menu */}
      <div className="fixed top-6 right-6 z-[100]">
        <motion.div className="relative flex flex-col items-end">
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                className="bg-white/90 backdrop-blur-md border border-emerald-100 rounded-2xl shadow-2xl p-3 mb-4 min-w-[180px] origin-top-right"
              >
                {menuItems.map((item) => (
                  <a 
                    key={item}
                    href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-slate-600 hover:text-brand-primary hover:bg-emerald-50 rounded-xl transition-all uppercase tracking-widest"
                  >
                    {item}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-14 h-14 bg-brand-primary text-white rounded-full shadow-lg flex items-center justify-center transition-transform active:scale-95 hover:rotate-90"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.div>
      </div>

      {/* Header / Hero */}
      <header className="relative py-16 sm:py-24 px-6 overflow-hidden border-b border-emerald-100 font-sans">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#dcfce7,transparent)] opacity-60" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-brand-primary text-[10px] sm:text-xs font-medium mb-6 uppercase tracking-widest"
          >
            <Zap size={14} />
            <span>The Future of Development</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-emerald-800 leading-[1.1]"
          >
            La Revolución del <span className="text-brand-accent glow-text">"Vibe Coding"</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-light px-4 sm:px-0"
          >
            Explorando el impacto de la IA Generativa y los Agentes Autónomos en el desarrollo de software moderno.
          </motion.p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        
        {/* Section 1: Definition */}
        <Section id="definicion" title="1. ¿Qué es el Vibe Coding?" icon={Terminal}>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <ArrowRight size={16} className="text-brand-primary" />
                Origen y Concepto
              </h3>
              <div className="p-6 bg-emerald-50/50 rounded-xl border border-emerald-100 text-slate-700">
                El Vibe Coding se trata de una nueva forma de programar basada en la inteligencia artificial, en la cual no hacer falta saber de programación para programar. Esto se debe a que simplemente basta con escribirle a la IA y decirle lo que tiene que hacer mediante prompts para que programe sin necesidad de que la persona tenga que escribir código.
              </div>
              <div className="mt-4 p-6 bg-emerald-50/50 rounded-xl border border-emerald-100 text-slate-700 space-y-4">
                <p>
                  Su origen se remonta a febrero de 2025, momento en el que el término se disparó en popularidad debido a un tweet del informático Andrej Karpathy (cofundador de OpenAI) en el que denominaba con el término "vibe coding" a esta nueva manera de programar adoptando una postura muy relajada en la que afirmaba dejarse llevar (de ahí la palabra "vibe") y dejar que la inteligencia artificial programará por sí misma con la información que le proporcionaba, sin preocuparse de nada. Además, este término fue elegido como "palabra del año 2025" por el diccionario Collins debido a su creciente popularidad.
                </p>
                <p>
                  Sin embargo Andrej Karpathy solo le puso nombre a algo que ya estaba surgiendo. Entre 2021 y 2024 comenzaron a aparecer asistentes de IA que poco a poco mejoraron sus servicios y comenzaron a ayudar en tareas de programación ofreciendo código. Sobre todo a finales de 2024 donde plataformas como Cursor o Lovable proporcionaron a individuos sin experiencia la capacidad de programar sus aplicaciones.
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <ArrowRight size={16} className="text-brand-primary" />
                ¿Por qué se ha vuelto viral?
              </h3>
              <div className="p-6 bg-emerald-50/50 rounded-xl border border-emerald-100 text-slate-700">
                Podemos afirmar que esta herramienta se ha vuelto tan viral por razones como: la gran accesibilidad y facilidad que proporciona a la hora de programar, ya que no es necesario saber de lenguajes de programación como Python o Java, pues solo es necesario el lenguaje natural; la gran velocidad con la que se pueden desarrollar aplicaciones ; y el fomento de su uso por parte del expertos como el propio Andrej Karpathy que describe el vibe coding de una manera tan atractiva y directa que llama la atención de usuarios de redes sociales y les anima a probarlo.
              </div>
            </div>
          </div>
        </Section>

        {/* Section 2: Tools */}
        <Section id="herramientas" title="2. Herramientas y Agentes de IA" icon={Cpu}>
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div 
                key={i}
                onClick={() => setActiveTool(activeTool === i ? null : i)}
                className={`p-6 rounded-xl border transition-all cursor-pointer ${
                  activeTool === i 
                  ? 'bg-emerald-100 border-brand-primary shadow-md' 
                  : 'bg-emerald-50/50 border-emerald-100 hover:border-brand-primary/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${i === 1 ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white'}`}>
                    {i === 1 ? <Github size={24} /> : <Sparkles size={24} />}
                  </div>
                  <h3 className="text-brand-primary font-mono text-xl">
                    {i === 1 ? 'GitHub Copilot' : 'Gemini Code Assist'}
                  </h3>
                </div>

                <div className="text-sm text-slate-600 mb-4">
                  {i === 1 
                    ? 'GitHub es una plataforma que actúa como "nube" permitiendo a los usuarios subir sus proyectos y permitir así la colaboración entre diferentes personas. Está basado en Git, el software de este programa, que permite el control de las versiones anteriores del proyecto permitiendo así volver a alguna anterior en caso de error. Además, a esta plataforma se le añadió en los últimos años Copilot, por lo que cuenta con una IA que ofrece numerosos beneficios.' 
                    : 'Es el asistente de código de Google, por lo que utiliza su IA Gemini. Este se encuentra integrado en las distintas aplicaciones de desarrollo de Google como: Google AI Studio, donde genera código.'}
                </div>
                
                <AnimatePresence>
                  {activeTool === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-4 border-t border-brand-primary/10 overflow-hidden"
                    >
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-bold text-brand-primary mb-2 flex items-center gap-2">
                            <Layers size={14} />
                            Análisis y Funcionamiento
                          </h4>
                          <div className="text-sm text-slate-700 bg-white/50 p-4 rounded-lg border border-emerald-100">
                            {i === 1 ? (
                              <div className="space-y-3">
                                <p>
                                  <strong>Github Copilot</strong>, si bien es cierto que su prueba gratuita incluye menos ventajas que el de pago (que permite utilizar más tokens y IAs de mejor calidad y más rápidas), es un asistente de IA que te ayuda en el proceso de escribir código, ya sea autocompletándolo o ofreciendo mejoras.
                                </p>
                                <p>
                                  Otra de sus funcionalidades es elaborar tareas complejas utilizando el propio lenguaje natural.
                                </p>
                                <p>
                                  Por otro lado este asistente permite ser integrado en otras plataformas de desarrollo de software como <strong>VS Code</strong> o <strong>Visual Studio</strong>.
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <p>
                                  Al igual que <strong>GitHub Copilot</strong>, <strong>Gemini Code Assist</strong> se puede integrar en plataformas de desarrollo de software como <strong>VS Code</strong> o <strong>GitHub</strong> y realiza tareas como generar código, completarlo o realizar sugerencias. También ofrece la posibilidad de establecer un chat para dudas.
                                </p>
                                <p>
                                  Dentro de <strong>Google AI Studio</strong>, somos capaces de utilizar esta herramienta para realizar con facilidad diferentes proyectos de manera gratuita solo utilizando nuestro lenguaje natural. De esta manera, aportando prompts la IA es capaz de generar los bloques de código adecuados para la situación.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="mt-4 flex justify-end">
                  <span className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">
                    {activeTool === i ? 'Cerrar info' : 'Ver análisis completo'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 3: Paradigm Shift */}
        <Section id="paradigma" title="3. El Cambio de Paradigma" icon={Code2}>
          <div className="space-y-4 mb-12">
            {[
              {
                trad: 'Se necesita saber de lenguajes informáticos (Python, Java...) para escribir el código acorde a unas reglas específicas',
                vibe: 'No es necesario saber escribir código, pues se puede programar con el propio lenguaje natural si se indica a la IA lo que tiene que hacer'
              },
              {
                trad: 'Se necesita ir línea a línea revisando y depurando el código para evitar errores. Por lo que la persona tiene el papel fundamental',
                vibe: 'Solo se necesita supervisar el código y en caso de error, definir el problema para que la IA lo solucione por sí sola. Por lo que la persona solo tiene papel asistencial'
              },
              {
                trad: 'Se obtienen resultados predecibles ya que el código por si solo no cambia',
                vibe: 'Se obtienen resultados cambiantes y evolutivos, pues la IA ajusta la información para obtener mejores resultados'
              }
            ].map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-emerald-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-white/50 p-6 border-b md:border-b-0 md:border-r border-emerald-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Terminal size={14} className="text-slate-500" />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Enfoque Tradicional</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{row.trad}</p>
                </div>
                <div className="bg-emerald-50/20 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <Zap size={14} className="text-brand-accent" />
                    </div>
                    <span className="text-[10px] uppercase font-bold text-brand-accent tracking-widest">Vibe Coding</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">{row.vibe}</p>
                </div>
              </div>
            ))}
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-8 text-center md:text-left">Evolución de Habilidades</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Traditional Skills */}
            <div className="space-y-6 group">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                  <BookOpen size={16} />
                </div>
                Programación Tradicional
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-4 bg-white border border-slate-100 rounded-xl text-slate-600 text-sm shadow-sm flex items-start gap-3">
                  <span className="text-slate-300 font-mono font-bold">1.</span>
                  <span className="leading-relaxed">Dominar el lenguaje informático y su sintaxis</span>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-xl text-slate-600 text-sm shadow-sm flex items-start gap-3">
                  <span className="text-slate-300 font-mono font-bold">2.</span>
                  <span className="leading-relaxed">Saber identificar errores en el código (depuración manual)</span>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-xl text-slate-600 text-sm shadow-sm flex items-start gap-3">
                  <span className="text-slate-300 font-mono font-bold">3.</span>
                  <span className="leading-relaxed">Memorizar estructuras complejas para escribir el código manualmente</span>
                </div>
              </div>
            </div>

            {/* Assisted Skills */}
            <div className="space-y-6 group">
              <h4 className="text-sm font-bold text-brand-primary uppercase tracking-widest flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                  <Zap size={16} className="text-brand-accent" />
                </div>
                Vibe Coding (Asistida)
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-slate-700 text-sm shadow-sm flex items-start gap-3">
                  <div className="bg-brand-accent/10 p-1 rounded-full mt-0.5">
                    <Zap size={10} className="text-brand-accent" />
                  </div>
                  <span className="leading-relaxed font-medium">Expresión clara y ordenada mediante prompts efectivos para dirigir a la IA</span>
                </div>
                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-slate-700 text-sm shadow-sm flex items-start gap-3">
                  <div className="bg-brand-accent/10 p-1 rounded-full mt-0.5">
                    <Zap size={10} className="text-brand-accent" />
                  </div>
                  <span className="leading-relaxed font-medium">Capacidad crítica para revisar y asegurar la calidad del código generado</span>
                </div>
                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-slate-700 text-sm shadow-sm flex items-start gap-3">
                  <div className="bg-brand-accent/10 p-1 rounded-full mt-0.5">
                    <Zap size={10} className="text-brand-accent" />
                  </div>
                  <span className="leading-relaxed font-medium">Visión creativa y estratégica para orientar la arquitectura del producto</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Section 4: Conclusion */}
        <Section id="conclusion" title="4. Conclusión Crítica" icon={MessageSquare}>
          <div className="p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-brand-accent/10 relative">
            <div className="absolute -top-3 left-8 px-4 py-1 bg-brand-accent text-white text-xs font-bold uppercase rounded-full">
              Reflexión
            </div>
            <p className="text-slate-900 font-medium mb-4 text-lg">
              Pregunta: ¿Va la IA a sustituir a los programadores a corto plazo?
            </p>
            <div className="text-slate-700 leading-relaxed space-y-4">
              <p>
                Desde mi punto de vista, no creo que se sustituya el trabajo de los programadores por las siguientes razones: lo primero y posiblemente más significativo es, que a corto plazo, no creo que la IA esté a la altura de programar código con la misma calidad que lo podría hacer un programador, ya que este dedica más tiempo, pues aunque la calidad de los servicios de la IA ha mejorado considerablemente en los últimos años sigue sin compararse con el código de un programador.
              </p>
              <p>
                Otra de las razones para argumentar mi conclusión sería que las empresas seguirán utilizando programadores en el futuro porque con ellos se aseguran de garantizar la seguridad de sus aplicaciones, ya que una aplicación realizada con IA podría otorgar información a las grandes empresas para utilizar sus datos y esto no les interesa.
              </p>
              <p>
                Finalmente, podría añadir que la IA también necesita de instrucciones para funcionar, por lo tanto siempre se va a necesitar alguien detrás de ella para que funcione.
              </p>
              <p className="font-semibold text-brand-accent">
                Entonces, aunque el "vibe coding" haya supuesto un gran avance en el software y vaya a cambiar el rol que puede llegar a tener el programador, siempre va a haber alguien supervisando la IA.
              </p>
            </div>
          </div>
        </Section>

        {/* Sources Button */}
        <div className="flex justify-center mt-8">
          <button 
            onClick={() => setShowSources(!showSources)}
            className="flex items-center gap-2 px-6 py-3 bg-brand-primary text-white rounded-full font-medium shadow-lg hover:bg-brand-primary/90 transition-all active:scale-95"
          >
            <BookOpen size={18} />
            Fuentes
          </button>
        </div>

        {/* Sources Content */}
        <AnimatePresence>
          {showSources && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 overflow-hidden"
            >
              <div className="p-8 bg-white rounded-2xl border border-emerald-100 shadow-inner relative">
                <button 
                  onClick={() => setShowSources(false)}
                  className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={20} />
                </button>
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <BookOpen size={20} className="text-brand-primary" />
                  Fuentes de Información
                </h3>

                {/* Tabs */}
                <div className="flex border-b border-slate-100 mb-6">
                  <button
                    onClick={() => setActiveSourceTab('origin')}
                    className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                      activeSourceTab === 'origin' ? 'text-brand-primary' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Origen y concepto
                    {activeSourceTab === 'origin' && (
                      <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveSourceTab('differences')}
                    className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                      activeSourceTab === 'differences' ? 'text-brand-primary' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Diferencias
                    {activeSourceTab === 'differences' && (
                      <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveSourceTab('github')}
                    className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                      activeSourceTab === 'github' ? 'text-brand-primary' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    GitHub
                    {activeSourceTab === 'github' && (
                      <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
                    )}
                  </button>
                </div>

                <div className="min-h-[150px]">
                  {activeSourceTab === 'origin' ? (
                    <div className="flex flex-col gap-8">
                      {/* Imagen 1: Origen */}
                      <div className="flex flex-col items-center gap-4">
                        <div className="relative group max-w-full">
                          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                          <div className="relative bg-white p-2 rounded-xl border border-slate-200 shadow-xl overflow-hidden">
                            <img 
                              src="/Imágenes mias /IMG-20260509-WA0003.jpg" 
                              alt="Origen del Vibe Coding" 
                              className="w-full h-auto rounded-lg"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-4 right-4">
                              <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1.5 text-slate-600">
                                <Sparkles size={12} className="text-emerald-500" />
                                Origen y Concepto
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Imagen 2: Concepto Adicional */}
                      <div className="flex flex-col items-center gap-4">
                        <div className="relative group max-w-full">
                          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                          <div className="relative bg-white p-2 rounded-xl border border-slate-200 shadow-xl overflow-hidden">
                            <img 
                              src="/Imágenes mias /IMG-20260509-WA0010.jpg" 
                              alt="Concepto Vibe Coding Adicional" 
                              className="w-full h-auto rounded-lg"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Imágenes 3 y 4: Virilidad / Causas */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col items-center gap-3">
                          <div className="relative group w-full">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                            <div className="relative bg-white p-2 rounded-xl border border-slate-200 shadow-lg overflow-hidden">
                              <img 
                                src="/Imágenes mias /IMG-20260509-WA0005.jpg" 
                                alt="Causas viralidad 2" 
                                className="w-full h-auto rounded-lg"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-center gap-3">
                          <div className="relative group w-full">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                            <div className="relative bg-white p-2 rounded-xl border border-slate-200 shadow-lg overflow-hidden">
                              <img 
                                src="/Imágenes mias /IMG-20260509-WA0004.jpg" 
                                alt="Causas viralidad 1" 
                                className="w-full h-auto rounded-lg"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : activeSourceTab === 'differences' ? (
                    <div className="flex flex-col items-center gap-8">
                      {/* Imagen: Programación Tradicional */}
                      <div className="relative group max-w-full">
                        <div className="absolute -inset-1 bg-gradient-to-r from-slate-400 to-slate-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                        <div className="relative bg-white p-2 rounded-xl border border-slate-200 shadow-xl overflow-hidden">
                          <img 
                            src="/Imágenes mias /IMG-20260509-WA0009.jpg" 
                            alt="Programación Tradicional" 
                            className="w-full h-auto rounded-lg"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      {/* Imagen: Comparativa (Existente) */}
                      <div className="relative group max-w-full">
                        <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                        <div className="relative bg-white p-2 rounded-xl border border-slate-200 shadow-2xl overflow-hidden">
                          <img 
                            src="/Imágenes mias /IMG-20260509-WA0006.jpg" 
                            alt="Comparativa Programación Tradicional vs Asistida" 
                            className="w-full h-auto rounded-lg"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <span className="bg-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                              <Layers size={16} className="text-brand-primary" />
                              Comparativa
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full space-y-2">
                        <p className="text-xs text-slate-500 font-medium text-center">Cuadro comparativo detallado: Programación Tradicional vs. Vibe Coding (Fomento de la IA).</p>
                      </div>
                    </div>
                  ) : activeSourceTab === 'github' ? (
                    <div className="flex flex-col items-center gap-6 py-8">
                      <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl mb-2">
                        <Github size={32} />
                      </div>
                      <div className="text-center space-y-4 max-w-md">
                        <h4 className="text-lg font-bold text-slate-900">¿Qué es GitHub?</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Consulta esta guía detallada sobre qué es GitHub y cómo se utiliza en el desarrollo moderno para gestionar proyectos colaborativos.
                        </p>
                        <a 
                          href="https://www.arsys.es/blog/que-es-github-y-como-utilizarlo" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all shadow-md active:scale-95"
                        >
                          Leer artículo en Arsys
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-100 py-12 px-6 bg-emerald-50/30">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-slate-500 text-sm mb-2">Trabajo realizado por: <span className="text-slate-900 font-semibold">Lorena Lourdes De La Fuente Vázquez</span></p>
            <p className="text-slate-400 text-xs">Fecha: Abril-Mayo 2026 | Proyecto: La Revolución del Vibe Coding</p>
          </div>
          <div className="flex gap-4">
            <button className="p-3 bg-white rounded-xl border border-emerald-100 text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm active:scale-95">
              <Github size={20} />
            </button>
            <button className="p-3 bg-white rounded-xl border border-emerald-100 text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm active:scale-95">
              <Twitter size={20} />
            </button>
            <button className="p-3 bg-white rounded-xl border border-emerald-100 text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm active:scale-95">
              <ExternalLink size={20} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
