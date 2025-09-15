import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, FileText, Eye, Settings } from 'lucide-react';
import { StepIndicator } from './components/StepIndicator';
import { PersonalInfoForm } from './components/PersonalInfoForm';
import { EducationForm } from './components/EducationForm';
import { ExperienceForm } from './components/ExperienceForm';
import { ProjectsForm } from './components/ProjectsForm';
import { SkillsForm } from './components/SkillsForm';
import { CertificationsForm } from './components/CertificationsForm';
import { ResumePreview } from './components/ResumePreview';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initialResumeData, ResumeData } from './types/resume';
import { generatePDF } from './utils/pdfGenerator';

const steps = [
  'Personal Info',
  'Education',
  'Experience',
  'Projects',
  'Skills',
  'Certifications'
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [resumeData, setResumeData] = useLocalStorage<ResumeData>('resumeData', initialResumeData);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<'classic' | 'modern' | 'minimal'>('modern');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      setIsGeneratingPDF(true);
      await generatePDF('resume-preview', `${resumeData.personalInfo.fullName || 'resume'}_resume.pdf`);
    } catch (error) {
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInfoForm
            data={resumeData.personalInfo}
            onChange={(personalInfo) => setResumeData({ ...resumeData, personalInfo })}
          />
        );
      case 1:
        return (
          <EducationForm
            data={resumeData.education}
            onChange={(education) => setResumeData({ ...resumeData, education })}
          />
        );
      case 2:
        return (
          <ExperienceForm
            data={resumeData.experience}
            onChange={(experience) => setResumeData({ ...resumeData, experience })}
          />
        );
      case 3:
        return (
          <ProjectsForm
            data={resumeData.projects}
            onChange={(projects) => setResumeData({ ...resumeData, projects })}
          />
        );
      case 4:
        return (
          <SkillsForm
            data={resumeData.skills}
            onChange={(skills) => setResumeData({ ...resumeData, skills })}
          />
        );
      case 5:
        return (
          <CertificationsForm
            data={resumeData.certifications}
            onChange={(certifications) => setResumeData({ ...resumeData, certifications })}
          />
        );
      default:
        return null;
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return (
          resumeData.personalInfo.fullName &&
          resumeData.personalInfo.email &&
          resumeData.personalInfo.phone &&
          resumeData.personalInfo.location &&
          resumeData.personalInfo.summary
        );
      case 1:
        return resumeData.education.every(edu => 
          edu.institution && edu.degree && edu.field && edu.startDate && edu.endDate
        );
      case 2:
        return resumeData.experience.every(exp => 
          exp.company && exp.position && exp.startDate && exp.description &&
          (exp.current || exp.endDate)
        );
      case 3:
        return resumeData.projects.every(project => 
          project.name && project.description && project.startDate && project.endDate &&
          project.technologies.some(tech => tech.trim())
        );
      case 4:
        return resumeData.skills.every(skillCategory => 
          skillCategory.category && skillCategory.skills.some(skill => skill.trim())
        );
      case 5:
        return resumeData.certifications.every(cert => 
          cert.name && cert.issuer && cert.date
        );
      default:
        return true;
    }
  };

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowPreview(false)}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back to Editor
                </button>
                <div className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-blue-600" />
                  <h1 className="text-xl font-semibold text-gray-900">Resume Preview</h1>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-600" />
                  <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value as any)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="modern">Modern</option>
                    <option value="classic">Classic</option>
                  </select>
                </div>
                <button
                  onClick={handleDownloadPDF}
                  disabled={isGeneratingPDF}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4" />
                  {isGeneratingPDF ? 'Generating...' : 'Download PDF'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="py-8">
          <ResumePreview data={resumeData} template={selectedTemplate} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <FileText className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Resume Builder</h1>
            </div>
            <p className="text-gray-600">Create a professional, ATS-friendly resume in minutes</p>
          </div>
        </div>
      </div>

      {/* Step Indicator */}
      <StepIndicator steps={steps} currentStep={currentStep} />

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          {renderCurrentStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="flex gap-4">
            <button
              onClick={() => setShowPreview(true)}
              className="flex items-center gap-2 px-6 py-3 text-blue-600 hover:text-blue-700 transition-colors border border-blue-200 rounded-lg hover:bg-blue-50"
            >
              <Eye className="w-5 h-5" />
              Preview Resume
            </button>

            {currentStep === steps.length - 1 ? (
              <button
                onClick={() => setShowPreview(true)}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Complete Resume
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;