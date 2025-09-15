import React from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Skill } from '../types/resume';

interface SkillsFormProps {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ data, onChange }) => {
  const addSkillCategory = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      category: '',
      skills: [''],
    };
    onChange([...data, newSkill]);
  };

  const removeSkillCategory = (id: string) => {
    onChange(data.filter(skill => skill.id !== id));
  };

  const updateCategory = (id: string, category: string) => {
    onChange(data.map(skill => 
      skill.id === id ? { ...skill, category } : skill
    ));
  };

  const addSkill = (id: string) => {
    onChange(data.map(skill =>
      skill.id === id ? { ...skill, skills: [...skill.skills, ''] } : skill
    ));
  };

  const updateSkill = (id: string, index: number, value: string) => {
    onChange(data.map(skill =>
      skill.id === id
        ? {
            ...skill,
            skills: skill.skills.map((s, i) => i === index ? value : s)
          }
        : skill
    ));
  };

  const removeSkill = (id: string, index: number) => {
    onChange(data.map(skill =>
      skill.id === id
        ? { ...skill, skills: skill.skills.filter((_, i) => i !== index) }
        : skill
    ));
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Skills</h2>
        <p className="text-gray-600">Organize your skills by category</p>
      </div>

      {data.map((skillCategory, index) => (
        <div key={skillCategory.id} className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Skill Category #{index + 1}</h3>
            <button
              onClick={() => removeSkillCategory(skillCategory.id)}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Name *
              </label>
              <input
                type="text"
                value={skillCategory.category}
                onChange={(e) => updateCategory(skillCategory.id, e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="e.g., Programming Languages, Tools, Soft Skills"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Skills *
                </label>
                <button
                  onClick={() => addSkill(skillCategory.id)}
                  className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                  + Add Skill
                </button>
              </div>
              <div className="space-y-2">
                {skillCategory.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex gap-2">
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => updateSkill(skillCategory.id, skillIndex, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter skill"
                      required
                    />
                    {skillCategory.skills.length > 1 && (
                      <button
                        onClick={() => removeSkill(skillCategory.id, skillIndex)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addSkillCategory}
        className="w-full py-3 px-6 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:border-blue-400 hover:text-blue-700 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Skill Category
      </button>
    </div>
  );
};