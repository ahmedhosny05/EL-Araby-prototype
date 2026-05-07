import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 border-t border-gray-800">
      <div className="container mx-auto py-6 px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
        <div>© {new Date().getFullYear()} EL ARABY Group — Smart Living Platform</div>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  )
}
