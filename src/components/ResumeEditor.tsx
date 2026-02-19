import type { Dispatch, SetStateAction, ChangeEvent, FC } from 'react';
import type { ResumeData, Experience, Education } from '../types';

interface ResumeEditorProps {
    data: ResumeData;
    setData: Dispatch<SetStateAction<ResumeData>>;
    onDownload: () => void;
    onPrint: () => void;
}

const ResumeEditor: FC<ResumeEditorProps> = ({ data, setData, onDownload, onPrint }) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const addExperience = () => {
        const newExp: Experience = {
            id: Math.random().toString(36).substr(2, 9),
            company: '',
            position: '',
            date: '',
            description: ''
        };
        setData(prev => ({ ...prev, experiences: [...prev.experiences, newExp] }));
    };

    const updateExperience = (id: string, field: keyof Experience, value: string) => {
        setData(prev => ({
            ...prev,
            experiences: prev.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
        }));
    };

    const addEducation = () => {
        const newEdu: Education = {
            id: Math.random().toString(36).substr(2, 9),
            school: '',
            degree: '',
            date: ''
        };
        setData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
    };

    const updateEducation = (id: string, field: keyof Education, value: string) => {
        setData(prev => ({
            ...prev,
            education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
        }));
    };

    return (
        <div className="sidebar">
            <h2 className="section-title">Resume Editor</h2>

            <div className="input-group">
                <label>Full Name</label>
                <input name="name" value={data.name} onChange={handleChange} />
            </div>

            <div className="input-group">
                <label>Job Title</label>
                <input name="title" value={data.title} onChange={handleChange} />
            </div>

            <div className="input-group">
                <label>Email</label>
                <input name="email" value={data.email} onChange={handleChange} />
            </div>

            <div className="input-group">
                <label>Phone</label>
                <input name="phone" value={data.phone} onChange={handleChange} />
            </div>

            <div className="input-group">
                <label>Summary</label>
                <textarea name="summary" value={data.summary} onChange={handleChange} rows={4} />
            </div>

            <hr style={{ margin: '1rem 0', border: 'none', borderTop: '1px solid var(--border)' }} />

            <h3 className="section-title" style={{ fontSize: '1rem' }}>Experience</h3>
            {data.experiences.map((exp) => (
                <div key={exp.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1rem', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
                    <input placeholder="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} />
                    <input placeholder="Position" value={exp.position} onChange={(e) => updateExperience(exp.id, 'position', e.target.value)} />
                    <input placeholder="Date" value={exp.date} onChange={(e) => updateExperience(exp.id, 'date', e.target.value)} />
                    <textarea placeholder="Description" value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} />
                </div>
            ))}
            <button className="add-btn" onClick={addExperience}>+ Add Experience</button>

            <hr style={{ margin: '1rem 0', border: 'none', borderTop: '1px solid var(--border)' }} />

            <h3 className="section-title" style={{ fontSize: '1rem' }}>Education</h3>
            {data.education.map((edu) => (
                <div key={edu.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1rem', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
                    <input placeholder="School" value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} />
                    <input placeholder="Degree" value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} />
                    <input placeholder="Date" value={edu.date} onChange={(e) => updateEducation(edu.id, 'date', e.target.value)} />
                </div>
            ))}
            <button className="add-btn" onClick={addEducation}>+ Add Education</button>

            <div style={{ marginTop: 'auto', padding: '1rem 0' }}>
                <button className="btn btn-primary" onClick={onDownload} style={{ width: '100%', marginBottom: '0.5rem' }}>
                    Download PNG PDF
                </button>
                <button className="btn" onClick={onPrint} style={{ width: '100%', background: 'var(--primary)', color: 'white' }}>
                    Print to PDF (Actual PDF)
                </button>
            </div>
        </div>
    );
};

export default ResumeEditor;
