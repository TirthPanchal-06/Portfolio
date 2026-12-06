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
      <figure className="group relative isolate aspect-square w-full max-w-md justify-self-center md:justify-self-end">
        <div
          aria-hidden="true"
          className="motion-safe:animate-[portrait-layer-in_800ms_ease-out_100ms_both] absolute inset-y-[9%] right-0 w-[57%] rounded-tl-[48%] rounded-br-[48%] bg-primary-700 dark:bg-primary-500"
        />
        <div
          aria-hidden="true"
          className="motion-safe:animate-[portrait-detail-in_650ms_ease-out_420ms_both] absolute bottom-[4%] left-[6%] aspect-square w-[33%] rounded-full bg-[repeating-linear-gradient(135deg,transparent_0_5px,currentColor_5px_6px)] text-primary-600/55 dark:text-primary-300/55"
        />
        <div
          aria-hidden="true"
          className="motion-safe:animate-[portrait-detail-in_650ms_ease-out_300ms_both] absolute left-[2%] top-[1%] aspect-square w-[82%] rounded-full border border-primary-700/60 dark:border-primary-300/70"
        />
        <div className="motion-safe:animate-[portrait-photo-in_950ms_cubic-bezier(0.22,1,0.36,1)_both] absolute left-[7%] top-[6%] aspect-square w-[82%] overflow-hidden rounded-full bg-primary-950 ring-4 ring-canvas dark:ring-canvas-dark">
          <img
            src="/certificate/logoimage.jpeg"
            alt="Tirth Panchal"
            width={720}
            height={630}
            fetchPriority="high"
            className="h-full w-full object-cover object-[45%_30%] contrast-[1.08] saturate-[0.82] motion-safe:transition-[transform,filter] motion-safe:duration-500 [@media(hover:hover)]:group-hover:saturate-100 motion-safe:[@media(hover:hover)]:group-hover:scale-[1.05]"
          />
        </div>
        <div
          aria-hidden="true"
          className="motion-safe:animate-[portrait-detail-in_650ms_ease-out_520ms_both] absolute bottom-[13%] right-[4%] aspect-square w-[15%] rounded-full border border-primary-300 dark:border-primary-50"
        />
        <div
          aria-hidden="true"
          className="motion-safe:animate-[portrait-detail-in_650ms_ease-out_580ms_both] absolute bottom-[18.5%] right-[9.5%] aspect-square w-[4%] rounded-full bg-primary-300 dark:bg-primary-50"
        />
      </figure>
    </div>
  </section>
);

export default Hero;
