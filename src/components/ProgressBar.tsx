interface Props {
  percent: number
  label?: string
}

export default function ProgressBar({ percent, label }: Props) {
  return (
    <div className="bg-gradient-to-br from-kamarenya-green to-kamarenya-dark rounded-2xl p-6 text-white">
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-lg">{label || 'Votre progression'}</span>
        <span className="text-3xl font-black text-kamarenya-gold">{percent}%</span>
      </div>
      <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
        <div className="h-full bg-kamarenya-gold rounded-full transition-all duration-700" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
