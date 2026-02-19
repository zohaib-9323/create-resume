import { forwardRef } from 'react';
import type { ResumeData } from '../types';

interface ResumeProps {
    data: ResumeData;
}

const Resume = forwardRef<HTMLDivElement, ResumeProps>(({ data }, ref) => {
    // Split experiences into two groups to demonstrate multi-page output
    const experiencesPage1 = data.experiences.slice(0, 3);
    const experiencesPage2 = data.experiences.slice(3);

    return (
        <div className="resume-container" ref={ref}>
            {/* Page 1 */}
            <div className="a4-page" id="resume-page-1">
                <header className="resume-header">
                    <h1 className="resume-name">{data.name || 'Your Name'}</h1>
                    <p className="resume-title">{data.title || 'Professional Title'}</p>
                    <div className="resume-contact">
                        {data.email && <span>{data.email}</span>}
                        {data.phone && <span>{data.phone}</span>}
                    </div>
                </header>

                {data.summary && (
                    <section className="resume-section">
                        <h2 className="resume-section-title">Summary</h2>
                        <p className="resume-item-desc">{data.summary}</p>
                    </section>
                )}

                <section className="resume-section">
                    <h2 className="resume-section-title">Experience</h2>
                    {experiencesPage1.map((exp) => (
                        <div key={exp.id} className="resume-item">
                            <div className="resume-item-header">
                                <span className="resume-item-title">{exp.position}</span>
                                <span className="resume-item-date">{exp.date}</span>
                            </div>
                            <div className="resume-item-company">{exp.company}</div>
                            <p className="resume-item-desc">{exp.description}</p>
                        </div>
                    ))}
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Education</h2>
                    {data.education.map((edu) => (
                        <div key={edu.id} className="resume-item">
                            <div className="resume-item-header">
                                <span className="resume-item-title">{edu.degree}</span>
                                <span className="resume-item-date">{edu.date}</span>
                            </div>
                            <div className="resume-item-company">{edu.school}</div>
                        </div>
                    ))}
                </section>

                <section className="resume-section">
                    <h2 className="resume-section-title">Skills</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {data.skills.map((skill) => (
                            <span
                                key={skill.id}
                                style={{
                                    background: 'var(--background)',
                                    padding: '4px 12px',
                                    borderRadius: '99px',
                                    fontSize: '0.85rem',
                                    color: 'var(--primary)',
                                    fontWeight: 500
                                }}
                            >
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </section>
            </div>

            {/* Page 2 - Triggered if there are more than 3 experiences */}
            {experiencesPage2.length > 0 && (
                <div className="a4-page" id="resume-page-2">
                    <section className="resume-section">
                        <h2 className="resume-section-title">Experience (Continued)</h2>
                        {experiencesPage2.map((exp) => (
                            <div key={exp.id} className="resume-item">
                                <div className="resume-item-header">
                                    <span className="resume-item-title">{exp.position}</span>
                                    <span className="resume-item-date">{exp.date}</span>
                                </div>
                                <div className="resume-item-company">{exp.company}</div>
                                <p className="resume-item-desc">{exp.description}</p>
                            </div>
                        ))}
                    </section>
                </div>
            )}
        </div>
    );
});

Resume.displayName = 'Resume';

export default Resume;
