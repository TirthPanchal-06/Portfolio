import { ArrowDown, Download } from 'lucide-react';

const Hero = () => (
  <section id="home" className="border-b border-slate-200 pt-28 pb-14 sm:pt-36 sm:pb-20 dark:border-slate-800">
    <div className="container mx-auto grid items-center gap-10 px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] md:px-12">
      <div>
        <p className="mb-5 font-mono text-sm text-primary-700 dark:text-primary-300">
          Software developer · Ahmedabad, India
        </p>
        <h1 className="font-serif text-[clamp(3.25rem,9vw,7.5rem)] leading-[0.95] tracking-tight">
          Tirth Panchal
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          I build web and mobile apps, from billing tools in Flutter to service management software in Django.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-primary-700 px-5 py-3 font-medium text-white hover:bg-primary-800 dark:bg-primary-300 dark:text-primary-950 dark:hover:bg-primary-200">
            View projects <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a href="/certificate/Tirth_Panchal.pdf" download className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            Résumé <Download size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">Open to internships and developer roles</p>
      </div>
      <figure className="w-full max-w-xs justify-self-start border border-slate-200 bg-white p-2 md:justify-self-end dark:border-slate-800 dark:bg-slate-900">
        <img src="/certificate/logoimage.jpeg" alt="Tirth Panchal" className="aspect-[4/5] w-full object-cover" fetchPriority="high" />
      </figure>
    </div>
  </section>
);

export default Hero;
