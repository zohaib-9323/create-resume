import { useState, useRef } from 'react';
import './App.css';
import type { ResumeData } from './types';
import Resume from './components/Resume';
import ResumeEditor from './components/ResumeEditor';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const App = () => {
  const [resumeData, setResumeData] = useState<ResumeData>({
    name: 'John Doe',
    title: 'Senior Software Engineer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 000-0000',
    summary: 'Experienced software engineer with a passion for building scalable and maintainable web applications. Proficient in React, Node.js, and TypeScript. Strong problem-solving skills and a team player.',
    experiences: [
      {
        id: '1',
        company: 'Tech Solutions Inc.',
        position: 'Senior Software Engineer',
        date: '2020 - Present',
        description: 'Led a team of developers in building a high-performance web application using React and TypeScript. Improved load times by 40% and implemented robust testing strategies.'
      },
      {
        id: '2',
        company: 'Web Developers Co.',
        position: 'Software Engineer',
        date: '2017 - 2020',
        description: 'Developed and maintained various client websites. Collaborated with designers to create intuitive user interfaces and ensured cross-browser compatibility.'
      }
    ],
    education: [
      {
        id: '1',
        school: 'University of Technology',
        degree: 'Bachelor of Science in Computer Science',
        date: '2013 - 2017'
      }
    ],
    skills: [
      { id: '1', name: 'React' },
      { id: '2', name: 'TypeScript' },
      { id: '3', name: 'Node.js' },
      { id: '4', name: 'PostgreSQL' },
      { id: '5', name: 'Docker' }
    ]
  });

  const resumeRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return;

    const pdf = new jsPDF('p', 'px', [794, 1123]);
    const pages = resumeRef.current.querySelectorAll('.a4-page');

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i] as HTMLElement;

      const canvas = await html2canvas(page, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');

      if (i > 0) {
        pdf.addPage([794, 1123], 'p');
      }

      pdf.addImage(imgData, 'PNG', 0, 0, 794, 1123);
    }

    pdf.save(`${resumeData.name.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="app-container">
      <ResumeEditor
        data={resumeData}
        setData={setResumeData}
        onDownload={handleDownloadPDF}
        onPrint={handlePrint}
      />
      <main className="preview-area">
        <Resume data={resumeData} ref={resumeRef} />
      </main>
    </div>
  );
};

export default App;
