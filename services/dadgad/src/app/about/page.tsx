import React from 'react';
import ReactMarkdown from 'react-markdown';
import data from '../data/data.json';

export default function AboutPage() {
  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center">
      <h1>{data.aboutPage.aboutPageHeading}</h1>
      <div>
        {data.aboutPage.aboutPageContent.map((content, index) => (
          <ReactMarkdown key={index}>
            {content}
          </ReactMarkdown>
        ))}
      </div>
    </div>
  );
}
