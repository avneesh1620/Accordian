import React, { useState } from 'react';

function App() {
  const [openIndex, setOpenIndex] = useState(null);

  const accordionData = [
    {
      title: 'What is React?',
      content: 'React is a JavaScript library for building user interfaces.'
    },
    {
      title: 'What is Tailwind CSS?',
      content: 'Tailwind CSS is a utility-first CSS framework for rapid UI development.'
    },
    {
      title: 'Why use an accordion?',
      content: 'Accordions help to organize content and improve UX by hiding and revealing info.'
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <div className="max-w-xl mx-auto mt-12 p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Simple Accordion</h1>
      
      {accordionData.map((item, index) => (
        <div key={index} className="border rounded mb-2">
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full text-left px-4 py-3 bg-gray-200 hover:bg-gray-300 focus:outline-none"
          >
            <div className="flex justify-between items-center">
              <span>{item.title}</span>
              <span>{openIndex === index ? '-' : '+'}</span>
            </div>
          </button>

          {openIndex === index && (
            <div className="px-4 py-3 bg-white border-t text-gray-700">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
