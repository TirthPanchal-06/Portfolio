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
          I build web and mobile apps for procurement, online retail, and everyday health management.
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
      <figure className="group relative isolate mr-3 mb-3 w-[calc(100%-0.75rem)] max-w-sm justify-self-center md:justify-self-end">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-[2.25rem_0.75rem_2.25rem_0.75rem] border border-primary-600/50 bg-primary-100 dark:border-primary-400/50 dark:bg-primary-950"
        />
        <div className="overflow-hidden rounded-[2.25rem_0.75rem_2.25rem_0.75rem] bg-primary-950 ring-1 ring-inset ring-white/15">
          <img
            src="/certificate/logoimage.jpeg"
            alt="Tirth Panchal"
            width={720}
            height={630}
            fetchPriority="high"
            className="aspect-[5/6] w-full object-cover object-[48%_35%] saturate-[0.85] contrast-[1.04] motion-safe:transition-[transform,filter] motion-safe:duration-500 motion-safe:ease-out [@media(hover:hover)]:group-hover:saturate-100 motion-safe:[@media(hover:hover)]:group-hover:scale-[1.04]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 rounded-b-[2.25rem_0.75rem] bg-gradient-to-t from-primary-950/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-3.5 size-8 border-r border-t border-white/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 size-8 border-b border-l border-white/75"
        />
      </figure>
    </div>
  </section>
);

export default Hero;
