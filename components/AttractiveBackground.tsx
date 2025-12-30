interface AttractiveBackgroundProps {
  variant: 'owner' | 'superadmin' | 'admin' | 'teacher' | 'parent';
  children: React.ReactNode;
}

export default function AttractiveBackground({ variant, children }: AttractiveBackgroundProps) {
  const backgrounds = {
    owner: 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50',
    superadmin: 'bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50',
    admin: 'bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50',
    teacher: 'bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50',
    parent: 'bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50',
  };

  const patterns = {
    owner: 'indigo',
    superadmin: 'blue',
    admin: 'green',
    teacher: 'orange',
    parent: 'pink',
  };

  const pattern = patterns[variant];

  return (
    <div className={`min-h-screen ${backgrounds[variant]} relative overflow-hidden`}>
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        {/* Top Left Blob */}
        <div 
          className={`absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-${pattern}-200 to-${pattern}-300 rounded-full blur-3xl animate-pulse`}
          style={{ animationDuration: '8s' }}
        ></div>
        
        {/* Top Right Blob */}
        <div 
          className={`absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-${pattern}-300 to-${pattern}-400 rounded-full blur-3xl animate-pulse`}
          style={{ animationDuration: '10s', animationDelay: '1s' }}
        ></div>
        
        {/* Bottom Left Blob */}
        <div 
          className={`absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-br from-${pattern}-200 to-${pattern}-300 rounded-full blur-3xl animate-pulse`}
          style={{ animationDuration: '12s', animationDelay: '2s' }}
        ></div>
        
        {/* Bottom Right Blob */}
        <div 
          className={`absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-br from-${pattern}-300 to-${pattern}-400 rounded-full blur-3xl animate-pulse`}
          style={{ animationDuration: '9s', animationDelay: '3s' }}
        ></div>

        {/* Center Accent */}
        <div 
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-${pattern}-100 to-transparent rounded-full blur-3xl opacity-40 animate-pulse`}
          style={{ animationDuration: '15s' }}
        ></div>
      </div>

      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle, ${pattern === 'owner' ? '#6366f1' :
                                                       pattern === 'superadmin' ? '#3b82f6' :
                                                       pattern === 'admin' ? '#10b981' :
                                                       pattern === 'teacher' ? '#f97316' :
                                                       '#ec4899'} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-4 h-4 bg-${pattern}-400 rounded-full opacity-20 animate-float`}></div>
        <div className={`absolute top-1/3 right-1/3 w-3 h-3 bg-${pattern}-500 rounded-full opacity-20 animate-float-delayed`}></div>
        <div className={`absolute bottom-1/4 left-1/3 w-5 h-5 bg-${pattern}-300 rounded-full opacity-20 animate-float`}></div>
        <div className={`absolute bottom-1/3 right-1/4 w-4 h-4 bg-${pattern}-400 rounded-full opacity-20 animate-float-delayed`}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
