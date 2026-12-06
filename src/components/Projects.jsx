import { FaGithub } from 'react-icons/fa';
import SectionTitle from './ui/SectionTitle';

const projects = [
  {
    title: 'VendSphere',
    description: 'Multi-tenant procurement platform for purchase approvals, vendor quotes, and purchase orders.',
    stack: 'React · Node.js · PostgreSQL',
    repo: 'VendSphere-Vendor-Procurement-Management-System',
  },
  {
    title: 'CareSync',
    description: 'Mobile app for medication reminders, prescription scanning, and health tracking.',
    stack: 'Flutter · Express · MongoDB',
    repo: 'Medicine-Reminder-App',
  },
  {
    title: 'SatinoStitch',
    description: 'Ethnic wear storefront with size and colour options, plus an admin dashboard for inventory and orders.',
    stack: 'JavaScript · Express · PostgreSQL',
    repo: 'SatinoStitch',
  },
  {
    title: 'Bill Flow',
    description: 'Mobile invoicing and reporting for small businesses.',
    stack: 'Flutter · Dart · Firebase',
    repo: 'BillFlow',
  },
  {
    title: 'Car Maintenance System',
    description: 'Bookings, service records, and invoicing for repair shops.',
    stack: 'Django · PostgreSQL · Bootstrap',
    repo: 'CarMaintenanceSystem',
  },
];

const Projects = () => (
  <section id="projects" className="py-10 md:py-14">
    <div className="container mx-auto px-6 md:px-12">
      <SectionTitle title="Selected work" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, description, stack, repo }) => (
          <article key={repo} className="surface flex flex-col gap-2 p-4 sm:p-5">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {description}
            </p>
            <p className="mt-auto pt-2 text-xs text-slate-600 dark:text-slate-400">{stack}</p>
            <a
              href={`https://github.com/TirthPanchal-06/${repo}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on GitHub`}
              className="inline-flex min-h-8 w-fit items-center gap-2 rounded-sm text-sm font-medium text-primary-700 hover:underline dark:text-primary-300"
            >
              <FaGithub size={15} aria-hidden="true" /> GitHub
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
