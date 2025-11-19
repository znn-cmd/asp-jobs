interface JobCardProps {
  title: string
  location: string
  description: string
  onViewDetails: () => void
}

export default function JobCard({ title, location, description, onViewDetails }: JobCardProps) {
  return (
    <div className="bg-white-smoke p-8 border border-marble-gray/20 hover:border-sand-gold transition-all duration-300 group">
      <h3 className="font-cormorant text-2xl md:text-3xl text-deep-black mb-2 group-hover:text-sand-gold transition-colors">
        {title}
      </h3>
      <p className="text-marble-gray mb-4">{location}</p>
      <p className="text-graphite mb-6 leading-relaxed">{description}</p>
      <button
        onClick={onViewDetails}
        className="px-6 py-3 bg-deep-black text-white-smoke hover:bg-sand-gold transition-colors duration-300 font-medium"
      >
        View Details
      </button>
    </div>
  )
}

