'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function SubmitTool() {
  const [showForm, setShowForm] = useState(false)

  return (
    <section className="py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">Have an AI tool to share?</h2>
        <p className="text-gray-600 mb-6">Submit your tool to reach thousands of potential users</p>
        
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
          >
            <Plus className="w-5 h-5" />
            Submit Tool
          </button>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-6 max-w-md mx-auto">
            <p className="text-gray-600 mb-4">Send tool details to:</p>
            <a 
              href="mailto:submit@aitools-finder.pages.dev?subject=Tool Submission"
              className="text-primary-600 font-medium hover:underline"
            >
              submit@aitools-finder.pages.dev
            </a>
            <p className="text-sm text-gray-500 mt-4">
              Include: Tool name, URL, description, category, and pricing
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
