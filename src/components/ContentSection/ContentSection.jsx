import React from 'react';
import ContentCard from './ContentCard';

const ContentSection = () => {
  const contentData = [
    {
      title: "हात सरेस कनर्व वञ्चरख व्राता",
      subtitle: "आस्पनानर्णयहर्त स्मारल",
      type: "media",
      content: "Media Content",
      version: "0.9.4"
    },
    {
      title: "नवलपटा बलवेहरयेसनो",
      subtitle: "त्सवात्ययाः 1",
      type: "list",
      content: [
        "सर्वे भवन्तु सुखिनः",
        "सर्वे सन्तु निरामयाः",
        "सर्वे भद्राणि पश्यन्तु",
        "मा कश्चिद् दुःखभाग् भवेत्"
      ]
    },
    {
      title: "कलंपतकारिसल नवव इबादतजार",
      subtitle: "आर्वार्स मसारत",
      type: "contact",
      content: [
        "न्वारानव",
        "बाययापपल समेट (राम विवाना।"
      ],
      contact: {
        icon: "📞",
        prefix: "NPCIC:25.",
        number: "89.0"
      }
    }
  ];

  return (
    <div className="py-12 bg-black bg-opacity-30 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contentData.map((item, index) => (
            <ContentCard key={index} data={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentSection;
