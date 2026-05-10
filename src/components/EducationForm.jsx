import { Plus, Trash2, GraduationCap } from 'lucide-react';
import React from 'react';

const EducationForm = ({ data, onChange }) => {

  const addEducation = () => {
    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduate_date: "",
      gpa: ""
    };
    onChange([...data, newEducation]);
  };

  const removeEducation = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateEducation = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>
            <GraduationCap className='size-5' />
            Education
          </h3>
          <p className='text-sm text-gray-500'>Add your education details</p>
        </div>
        <button
          onClick={addEducation}
          className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors'
        >
          <Plus className='size-4' />
          Add Education
        </button>
      </div>

      {data.length === 0 ? (
        <div className='text-center py-8 text-gray-500'>
          <GraduationCap className='w-12 h-12 mx-auto mb-3 text-gray-300' />
          <p>No education added yet.</p>
          <p className='text-sm'>Click "Add Education" to get started</p>
        </div>
      ) : (
        <div className='space-y-4'>
          {data.map((education, index) => (
            <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
              <div className='flex justify-between items-center'>
                <h4 className='text-sm font-medium text-gray-700'>Education #{index + 1}</h4>
                <button
                  onClick={() => removeEducation(index)}
                  className='text-red-500 hover:text-red-700 transition-colors'
                >
                  <Trash2 className='size-4' />
                </button>
              </div>

              <div className='grid md:grid-cols-2 gap-3'>
                {/* ✅ Fix 1: Added border/rounded classes so inputs are visible */}
                <input
                  value={education.institution || ""}
                  onChange={(e) => updateEducation(index, "institution", e.target.value)}
                  type='text'
                  placeholder='Institution name'
                  className='px-3 py-2 text-sm border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400'
                />
                <input
                  value={education.degree || ""}
                  onChange={(e) => updateEducation(index, "degree", e.target.value)}
                  type='text'
                  placeholder='Degree (e.g. B.Tech)'
                  className='px-3 py-2 text-sm border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400'
                />
                <input
                  value={education.field || ""}
                  onChange={(e) => updateEducation(index, "field", e.target.value)}
                  type='text'
                  placeholder='Field of study'
                  className='px-3 py-2 text-sm border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400'
                />
                {/* ✅ Fix 2: Corrected graduate_date_date → graduate_date */}
                <input
                  value={education.graduate_date || ""}
                  onChange={(e) => updateEducation(index, "graduate_date", e.target.value)}
                  type='month'
                  className='px-3 py-2 text-sm border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400'
                />
                {/* ✅ Fix 3: Removed duplicate field input — was here before */}
              </div>

              <input
                value={education.gpa || ""}
                onChange={(e) => updateEducation(index, "gpa", e.target.value)}
                type='text'
                placeholder='GPA (optional)'
                className='px-3 py-2 text-sm border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400'
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;