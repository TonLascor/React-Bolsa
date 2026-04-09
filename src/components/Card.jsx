import React from 'react'

function Card({ children, title, color = 'blue' }) {

    const colorClasses ={
        blue: "bg-blue-100 hover:bg-blue-200"
    }

  return (
    <div className={`border-l-4 rounded-xl ${colorClasses[color]} p-6`}>
        {title && (
            <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
        )}
        <div className="text-gray-700">
            {children}
        </div>
    </div>
  )
}

export default Card;