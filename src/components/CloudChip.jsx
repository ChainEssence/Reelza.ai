import React from 'react'

const CloudChip = ({ title, description, icon, variant = 'default' }) => {
  return (
    <div className={`cloud-chip text-center ${variant === 'metric' ? 'text-center' : ''}`}>
      {icon && (
        <div className="flex justify-center mb-4">
          <div className="w-10 h-10 flex items-center justify-center">
            {icon}
          </div>
        </div>
      )}
      
      <h3 className={`font-semibold text-text mb-3 ${
        variant === 'metric' ? 'text-3xl sm:text-4xl' : 'text-lg'
      }`}>
        {title}
      </h3>
      
      <p className={`text-muted leading-relaxed ${
        variant === 'metric' ? 'text-base' : 'text-sm'
      }`}>
        {description}
      </p>
    </div>
  )
}

export default CloudChip
