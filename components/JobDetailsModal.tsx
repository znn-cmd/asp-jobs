'use client'

import Modal from './Modal'

interface JobDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  job: {
    title: string
    location: string
    fullDescription: string
    requirements: string[]
    responsibilities: string[]
    benefits: string[]
  }
  onApply: () => void
}

export default function JobDetailsModal({ isOpen, onClose, job, onApply }: JobDetailsModalProps) {
  const handleClose = () => {
    onClose()
  }

  const handleApply = () => {
    onApply()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div>
        <h2 className="font-cormorant text-3xl md:text-4xl text-deep-black mb-2">
          {job.title}
        </h2>
        <p className="text-sand-gold mb-8">{job.location}</p>

        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-graphite leading-relaxed mb-6">
            {job.fullDescription}
          </p>
        </div>

        <div className="space-y-8 mb-8">
          <div>
            <h3 className="font-cormorant text-2xl text-deep-black mb-4">Key Responsibilities</h3>
            <ul className="space-y-2">
              {job.responsibilities.map((item, index) => (
                <li key={index} className="text-graphite flex items-start">
                  <span className="text-sand-gold mr-3">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-cormorant text-2xl text-deep-black mb-4">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((item, index) => (
                <li key={index} className="text-graphite flex items-start">
                  <span className="text-sand-gold mr-3">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-cormorant text-2xl text-deep-black mb-4">What We Offer</h3>
            <ul className="space-y-2">
              {job.benefits.map((item, index) => (
                <li key={index} className="text-graphite flex items-start">
                  <span className="text-sand-gold mr-3">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-marble-gray/30">
          <button
            onClick={handleApply}
            className="flex-1 px-8 py-4 bg-sand-gold text-deep-black hover:bg-sand-gold/90 transition-colors duration-300 font-medium text-lg"
          >
            Apply Now
          </button>
          <button
            onClick={handleClose}
            className="px-8 py-4 border-2 border-deep-black text-deep-black hover:bg-deep-black hover:text-white-smoke transition-colors duration-300 font-medium text-lg"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  )
}

