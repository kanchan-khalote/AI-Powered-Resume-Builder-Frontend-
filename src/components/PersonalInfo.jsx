 import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Globe, 
  Link
} from 'lucide-react'
import React from 'react'

const fields = [
  { key: "full_name", label: "Full Name", icon: User, type: "text", required: true },
  { key: "email", label: "Email Address", icon: Mail, type: "email", required: true },
  { key: "phone", label: "Phone Number", icon: Phone, type: "tel" },
  { key: "location", label: "Location", icon: MapPin, type: "text" },
  { key: "profession", label: "Profession", icon: Briefcase, type: "text" },
  { key: "website", label: "Personal Website", icon: Globe, type: "url" },
  
]

const PersonalInfo = ({ data = {}, onChange, removeBackground, setRemoveBackground }) => {

  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div>
      <h3 className='text-lg font-semibold text-gray-900'>Personal Information</h3>
      <p className='text-sm text-gray-600'>Get started with the personal information</p>

      {/* Image Upload */}
      <div className='flex items-center gap-4'>
        <label className='cursor-pointer'>
          {data?.image ? (
            <img
              src={
                typeof data.image === 'string'
                  ? data.image
                  : URL.createObjectURL(data.image)
              }
              alt="user"
              className='w-16 h-16 rounded-full object-cover mt-5 ring ring-slate-300 hover:opacity-80'
            />
          ) : (
            <div className='inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-700'>
              <User className='w-10 h-10 p-2.5 border rounded-full' />
              <span>Upload your image</span>
            </div>
          )}

          <input
            type="file"
            accept='image/*'
            className='hidden'
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleChange("image", e.target.files[0])
              }
            }}
          />
        </label>

        {/* Remove Background Toggle */}
        {data?.image && typeof data.image === 'object' && (
          <div className='flex flex-col gap-1 pl-4 text-sm'>
            <p>Remove Background</p>

            <label className='relative inline-flex items-center cursor-pointer gap-3'>
              <input
                type="checkbox"
                className='sr-only peer'
                checked={removeBackground}
                onChange={() => setRemoveBackground(prev => !prev)}
              />

              <div className='w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-600 transition-colors duration-200'></div>

              <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 peer-checked:translate-x-4'></span>
            </label>
          </div>
        )}
      </div>

      {/* Dynamic Fields */}
      {fields.map((field) => {
        const Icon = field.icon

        return (
          <div key={field.key} className='space-y-1 mt-5'>
            <label className='flex items-center gap-3 text-sm font-medium text-gray-600'>
              <Icon className="size-4" />
              {field.label}
              {field.required && <span className='text-red-500'>*</span>}
            </label>

            <input
              type={field.type}
              value={data?.[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className='mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none text-sm'
              placeholder={`Enter your ${field.label.toLowerCase()}`}
              required={field.required}
            />
          </div>
        )
      })}
    </div>
  )
}

export default PersonalInfo