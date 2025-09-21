import React from 'react';

const ContentCard = ({ data }) => {
  const renderContent = () => {
    switch (data.type) {
      case 'media':
        return (
              <div className="bg-gray-800 p-4 rounded border border-orange-400 relative">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-black rounded-full border-2 border-orange-400 flex items-center justify-center mr-4">
                    <div className="w-4 h-4 bg-gradient-to-t from-orange-600 to-orange-400 rounded-full animate-pulse"></div>
                  </div>
                  <div className="text-orange-500 text-sm">{data.content}</div>
                </div>
                <div className="absolute bottom-2 right-2 text-orange-500 text-xs">{data.version}</div>
              </div>
        );
      
      case 'list':
        return (
          <div className="space-y-2">
            {data.content.map((item, index) => (
              <p key={index} className="text-red-800 text-sm">• {item}</p>
            ))}
          </div>
        );
      
      case 'contact':
        return (
          <div className="space-y-3">
            {data.content.map((item, index) => (
              <p key={index} className="text-red-800 text-sm">{item}</p>
            ))}
            <div className="flex items-center bg-gray-800 p-2 rounded border border-orange-400">
              <div className="text-orange-500 mr-2">{data.contact.icon}</div>
              <span className="text-orange-500 text-sm">{data.contact.prefix}</span>
              <span className="text-orange-500 text-sm ml-auto">{data.contact.number}</span>
            </div>
          </div>
        );
      
      default:
        return <div className="text-red-800 text-sm">{data.content}</div>;
    }
  };

  return (
    <div className="bg-black bg-opacity-50 p-6 rounded-lg border border-orange-400">
      <h3 className="text-orange-500 text-lg font-bold mb-2">{data.title}</h3>
      <p className="text-red-800 text-sm mb-4">{data.subtitle}</p>
      {renderContent()}
    </div>
  );
};

export default ContentCard;
