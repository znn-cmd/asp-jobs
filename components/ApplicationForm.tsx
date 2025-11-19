'use client'

import { useEffect } from 'react'

interface ApplicationFormProps {
  jobTitle?: string
  onClose: () => void
}

export default function ApplicationForm({ jobTitle, onClose }: ApplicationFormProps) {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://link.msgsndr.com/js/form_embed.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return (
    <div>
      {jobTitle && (
        <h2 className="font-cormorant text-3xl md:text-4xl text-deep-black mb-2">
          Apply for {jobTitle}
        </h2>
      )}
      {!jobTitle && (
        <h2 className="font-cormorant text-3xl md:text-4xl text-deep-black mb-2">
          Apply Now
        </h2>
      )}
      <p className="text-marble-gray mb-8">Please fill out the form below.</p>
      
      <div className="relative" style={{ minHeight: '920px' }}>
        <iframe
          src="https://api.leadconnectorhq.com/widget/form/2APuqMw8iAVLqoYKsj8b"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            borderRadius: '3px'
          }}
          id="inline-2APuqMw8iAVLqoYKsj8b"
          data-layout="{'id':'INLINE'}"
          data-trigger-type="alwaysShow"
          data-trigger-value=""
          data-activation-type="alwaysActivated"
          data-activation-value=""
          data-deactivation-type="neverDeactivate"
          data-deactivation-value=""
          data-form-name="Agent form"
          data-height="920"
          data-layout-iframe-id="inline-2APuqMw8iAVLqoYKsj8b"
          data-form-id="2APuqMw8iAVLqoYKsj8b"
          title="Agent form"
        />
      </div>

      <div className="flex justify-end pt-4 mt-4 border-t border-marble-gray/30">
        <button
          onClick={onClose}
          className="px-8 py-4 border-2 border-deep-black text-deep-black hover:bg-deep-black hover:text-white-smoke transition-colors duration-300 font-medium text-lg"
        >
          Close
        </button>
      </div>
    </div>
  )
}
