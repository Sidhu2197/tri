import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center my-10">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      <p className="ml-4 text-slate-400">Analyzing your project...</p>
    </div>
  );
};

export default Loader;
