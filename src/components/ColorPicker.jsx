import { Check,Palette } from 'lucide-react';
import React, { useState } from 'react'

const ColorPicker = ({selectedColor,onChange}) => {
    const colors = [
    { name: "Blue",      value: "#3B82F6" },
    { name: "Red",       value: "#EF4444" },
    { name: "Green",     value: "#22C55E" },
    { name: "Yellow",    value: "#EAB308" },
    { name: "Purple",    value: "#A855F7" },
    { name: "Pink",      value: "#EC4899" },
    { name: "Orange",    value: "#F97316" },
    { name: "Teal",      value: "#14B8A6" },
    { name: "Cyan",      value: "#06B6D4" },
    { name: "Indigo",    value: "#6366F1" },
    { name: "Violet",    value: "#7C3AED" },
    { name: "Fuchsia",   value: "#D946EF" },
    { name: "Rose",      value: "#F43F5E" },
    { name: "Amber",     value: "#F59E0B" },
    { name: "Lime",      value: "#84CC16" },
    { name: "Emerald",   value: "#10B981" },
    { name: "Sky",       value: "#0EA5E9" },
    { name: "Slate",     value: "#64748B" },
    { name: "Gray",      value: "#6B7280" },
    { name: "Zinc",      value: "#71717A" },
    { name: "Stone",     value: "#78716C" },
    { name: "Neutral",   value: "#737373" },
    { name: "Coral",     value: "#FF6B6B" },
    { name: "Mint",      value: "#4ECDC4" },
    { name: "Lavender",  value: "#967BB6" },
    { name: "Gold",      value: "#FFD700" },
    { name: "Salmon",    value: "#FA8072" },
    { name: "Turquoise", value: "#40E0D0" },
    { name: "Crimson",   value: "#DC143C" },
    { name: "Olive",     value: "#6B8E23" },
];
    
  const [ isOpen,setIsOpen] = useState(false);

  return (
    <div className='relative'>
       <button onClick={()=> setIsOpen(!isOpen)} className='flex items-center gap-1 text-am text-purple-600 bg-gradient-to-br from-purple-50 to-purple-100 ring-purple-300 hover:ring transition-all px-3 py-2 rounded-lg'>
        <Palette size={16} /> <span className='max-sm:hiddem'>Accent</span>
       </button>
       {isOpen && (
        <div className='grid grid-cols-4 w-60 gap-2 absolute top-full left-0 right-0 p-3 mt-2 z-10 bg-white rounded -md border border-gray-200 shadow-sm'>
            {colors.map((color)=>(
                <div  key={color.value}className='relative cursor-pointer group flex flex-col' onClick={()=> {onChange(color.value); setIsOpen(false) }}>
                    <div className='w-12 h-12 rounded-full border-2 border-transparent group-hover:border-black/25 transition-colors' style={{background : color.value}}></div>
                    {selectedColor === color.value && (
                       <div className='absolute top-0 left-0 right-0 bottom-4.5 flex items-center justify-center'>
                        <Check className="size-5 text-white"/>
                       </div>
                    )}
                    <p className='text-xs text-center mt-1 text=gray-600'>{color.name}</p>
                </div>
            ))}
        </div>
       )}
    </div>
  )
}

export default ColorPicker
