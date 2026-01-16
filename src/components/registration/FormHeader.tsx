const FormHeader = () => {
  return (
    <div className="text-center mb-8 animate-fadeIn">
      {/* Tricolor stripe */}
      <div className="flex h-2 mb-6 rounded-full overflow-hidden shadow-soft">
        <div className="flex-1 bg-saffron" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-indian-green" />
      </div>
      
      {/* Logo and Title */}
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border-4 border-primary/20 shadow-soft">
          <span className="text-3xl">🇮🇳</span>
        </div>
        
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
            जन जागृति सेवा समिति
          </h1>
          <p className="text-lg sm:text-xl text-primary font-semibold">
            JAN JAGRITI SEVA SAMITI
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Member Registration Form • सदस्य पंजीकरण प्रपत्र
          </p>
        </div>
      </div>
      
      {/* Decorative line */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
        <div className="w-2 h-2 rounded-full bg-primary" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
      </div>
    </div>
  );
};

export default FormHeader;
