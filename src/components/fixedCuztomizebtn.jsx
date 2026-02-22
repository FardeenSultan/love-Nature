import React from 'react'

const fixedCuztomizebtn = () => {
  return (
    <div>
        {/* fixed customize button */}
        <div className="fixed right-0 top-1/3 -translate-y-1/2 z-50">
          <a
            href="/customize"
            
            className="bg-white text-black px-2 py-3 hover:text-blue-500 flex items-center gap-4 shadow-2xl"
          >
            <span>🎨</span>
            <span className="font-semibold">
              Customize
            </span>
          </a>
        </div>
      
    </div>
  )
}

export default fixedCuztomizebtn
