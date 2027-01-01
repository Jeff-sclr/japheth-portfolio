import { siteConfig } from '../config/site';

// Shows the CV inside the page. Viewers see it on screen, without a download button.
export default function CvViewer() {
  return (
    <section id="cv" className="scroll-mt-24 border-t border-[var(--line)] px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// CURRICULUM VITAE</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Resume</h2>
        <div className="card-hover mt-10 overflow-hidden p-2">
          <iframe
            src={`${siteConfig.cvFile}#toolbar=0&navpanes=0`}
            title="Japheth Mwasya curriculum vitae"
            className="h-[80vh] w-full rounded-xl bg-white"
          />
        </div>
      </div>
    </section>
  );
}