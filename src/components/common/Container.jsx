const Container = ({ children, className = '', style = {} }) => {
  return (
    <div 
      className={`container mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default Container;
