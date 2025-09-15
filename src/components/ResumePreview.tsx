import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Calendar } from 'lucide-react';
import { ResumeData } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeData;
  template: 'classic' | 'modern' | 'minimal';
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template }) => {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month] = dateStr.split('-');
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const formatDateRange = (start: string, end: string, current?: boolean) => {
    const startFormatted = formatDate(start);
    const endFormatted = current ? 'Present' : formatDate(end);
    return `${startFormatted} - ${endFormatted}`;
  };

  if (template === 'modern') {
    return (
      <div id="resume-preview" className="bg-white shadow-lg rounded-lg overflow-hidden max-w-4xl mx-auto">
        {/* Header with color accent */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
          <div className="flex flex-col md:flex-row justify-between items-start">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{data.personalInfo.fullName || 'Your Name'}</h1>
              <p className="text-blue-100 text-lg leading-relaxed">{data.personalInfo.summary || 'Your professional summary will appear here'}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{data.personalInfo.email || 'email@example.com'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{data.personalInfo.phone || '+1 (555) 123-4567'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{data.personalInfo.location || 'City, State'}</span>
            </div>
            {data.personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" />
                <span>{data.personalInfo.linkedin}</span>
              </div>
            )}
            {data.personalInfo.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>{data.personalInfo.website}</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-8">
          {/* Experience */}
          {data.experience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">Experience</h2>
              <div className="space-y-6">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                        <p className="text-blue-600 font-medium">{exp.company}</p>
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{exp.description}</p>
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="list-disc list-inside text-gray-700 space-y-1">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">Education</h2>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                      <p className="text-blue-600 font-medium">{edu.institution}</p>
                      {edu.gpa && <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>}
                      {edu.achievements && <p className="text-gray-700 text-sm mt-1">{edu.achievements}</p>}
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDateRange(edu.startDate, edu.endDate)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">Projects</h2>
              <div className="space-y-4">
                {data.projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDateRange(project.startDate, project.endDate)}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.technologies.filter(tech => tech.trim()).map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <p className="text-blue-600 text-sm">
                        <Globe className="w-4 h-4 inline mr-1" />
                        {project.link}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Skills */}
            {data.skills.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">Skills</h2>
                <div className="space-y-3">
                  {data.skills.map((skillCategory) => (
                    <div key={skillCategory.id}>
                      <h3 className="font-semibold text-gray-900 mb-1">{skillCategory.category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {skillCategory.skills.filter(skill => skill.trim()).map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {data.certifications.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">Certifications</h2>
                <div className="space-y-3">
                  {data.certifications.map((cert) => (
                    <div key={cert.id}>
                      <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                      <p className="text-blue-600 text-sm">{cert.issuer}</p>
                      <p className="text-gray-600 text-sm">
                        {formatDate(cert.date)}
                        {cert.expiryDate && ` - ${formatDate(cert.expiryDate)}`}
                      </p>
                      {cert.credentialId && (
                        <p className="text-gray-600 text-xs">ID: {cert.credentialId}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Classic Template
  return (
    <div id="resume-preview" className="bg-white shadow-lg rounded-lg overflow-hidden max-w-4xl mx-auto p-8">
      {/* Header */}
      <header className="text-center mb-8 pb-6 border-b border-gray-300">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">{data.personalInfo.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-4 text-gray-600 text-sm mb-4">
          <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            <span>{data.personalInfo.email || 'email@example.com'}</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone className="w-4 h-4" />
            <span>{data.personalInfo.phone || '+1 (555) 123-4567'}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{data.personalInfo.location || 'City, State'}</span>
          </div>
          {data.personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="w-4 h-4" />
              <span>{data.personalInfo.linkedin}</span>
            </div>
          )}
          {data.personalInfo.website && (
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              <span>{data.personalInfo.website}</span>
            </div>
          )}
        </div>
        <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
          {data.personalInfo.summary || 'Your professional summary will appear here'}
        </p>
      </header>

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider">Experience</h2>
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-700 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-gray-600 text-sm">
                    {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">{exp.description}</p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider">Education</h2>
          <div className="space-y-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                  <p className="text-gray-700">{edu.institution}</p>
                  {edu.gpa && <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>}
                  {edu.achievements && <p className="text-gray-700 text-sm mt-1">{edu.achievements}</p>}
                </div>
                <span className="text-gray-600 text-sm">
                  {formatDateRange(edu.startDate, edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider">Projects</h2>
          <div className="space-y-4">
            {data.projects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                  <span className="text-gray-600 text-sm">
                    {formatDateRange(project.startDate, project.endDate)}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">{project.description}</p>
                <p className="text-gray-600 text-sm mb-2">
                  <strong>Technologies:</strong> {project.technologies.filter(tech => tech.trim()).join(', ')}
                </p>
                {project.link && (
                  <p className="text-gray-600 text-sm">
                    <strong>Link:</strong> {project.link}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider">Skills</h2>
            <div className="space-y-3">
              {data.skills.map((skillCategory) => (
                <div key={skillCategory.id}>
                  <h3 className="font-semibold text-gray-900 mb-1">{skillCategory.category}</h3>
                  <p className="text-gray-700 text-sm">
                    {skillCategory.skills.filter(skill => skill.trim()).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {data.certifications.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider">Certifications</h2>
            <div className="space-y-3">
              {data.certifications.map((cert) => (
                <div key={cert.id}>
                  <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                  <p className="text-gray-700 text-sm">{cert.issuer}</p>
                  <p className="text-gray-600 text-sm">
                    {formatDate(cert.date)}
                    {cert.expiryDate && ` - ${formatDate(cert.expiryDate)}`}
                  </p>
                  {cert.credentialId && (
                    <p className="text-gray-600 text-xs">ID: {cert.credentialId}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};