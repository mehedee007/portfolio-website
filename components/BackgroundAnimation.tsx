export default function BackgroundAnimation() {
  return (
    <div className="fixed w-full h-full top-0 left-0 -z-10 opacity-[0.03] pointer-events-none">
      <div 
        className="w-full h-full animate-grid"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 2px, rgb(59 130 246) 2px, rgb(59 130 246) 4px),
            repeating-linear-gradient(90deg, transparent, transparent 2px, rgb(59 130 246) 2px, rgb(59 130 246) 4px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  )
}
