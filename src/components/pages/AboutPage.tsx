import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { DIVISIONS } from '../../data/divisions';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6 lg:px-10">
      <div className="max-w-3xl space-y-4">
        <div className="font-mono text-[10px] tracking-[0.24em] text-[#16C784] uppercase">
          About ANTHROX
        </div>
        <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-[#F1F5F2] sm:text-5xl">
          Humanity&apos;s Mind. Tomorrow&apos;s World.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#929D96]">
          ANTHROX is a parent technology and innovation group founded by{' '}
          <span className="text-[#F1F5F2]">Abhishek Jha</span>, connecting six independent
          divisions across software systems, communication technology, scientific engineering,
          artificial intelligence, life sciences, and human behavioural studies.
        </p>
      </div>

      <div className="ax-luminous-rule my-12 h-px opacity-45" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            code: '01',
            title: 'Mission',
            body: 'Build clear, interactive, and scientifically grounded software, simulations, and engineering laboratories that turn complex disciplines into tangible exploration.',
          },
          {
            code: '02',
            title: 'Vision',
            body: 'Maintain a cohesive multi-disciplinary ecosystem where intelligent systems, natural sciences, and human studies inform one another without sacrificing technical honesty.',
          },
          {
            code: '03',
            title: 'Philosophy',
            body: 'Every project remains an independent codebase with transparent scope — distinguishing live working builds from educational models and planned future phases.',
          },
        ].map((item) => (
          <div key={item.code} className="ax-card space-y-3 rounded-sm p-7">
            <div className="font-mono text-[11px] text-[#16C784]">{item.code}</div>
            <h2 className="font-display text-2xl font-medium text-[#F1F5F2]">{item.title}</h2>
            <p className="text-[14px] leading-relaxed text-[#929D96]">{item.body}</p>
          </div>
        ))}
      </div>

      {/* Six-division governance ledger */}
      <section className="mt-16">
        <h2 className="mb-6 font-display text-2xl font-semibold text-[#F1F5F2]">
          Group Architecture
        </h2>
        <div className="divide-y divide-[#F1F5F2]/8 border-y border-[#F1F5F2]/8">
          {DIVISIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => navigate(`/divisions/${d.id}`)}
              className="group flex w-full flex-col justify-between gap-2 py-4 text-left transition-colors hover:bg-[#070B09] sm:flex-row sm:items-center sm:px-3"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] text-[#16C784]">{d.number}</span>
                <div>
                  <span className="font-display text-[17px] font-medium text-[#F1F5F2] group-hover:text-[#55E6A5]">
                    {d.name}
                  </span>
                  <span className="ml-3 hidden text-[13px] text-[#929D96] md:inline">
                    {d.sector}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#929D96] group-hover:text-[#55E6A5]">
                <span>{d.status}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="mt-14 ax-card flex flex-col justify-between gap-6 rounded-sm p-8 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-[#16C784] uppercase">
            Leadership Note
          </div>
          <p className="mt-1.5 text-[15px] text-[#F1F5F2]">
            Founded by Abhishek Jha. Every repository across the group is independently maintained.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#16C784] px-5 py-2.5 text-[13px] font-semibold text-[#030504] hover:bg-[#55E6A5]"
        >
          <span>Browse Verified Projects</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
