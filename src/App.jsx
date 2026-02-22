import Header from '../components/Header/Header.jsx';
import { useState } from 'react';
import Section from '../components/Section.jsx';
import CoreConcepts from '../components/CoreConcepts.jsx';
import Examples from '../components/Examples.jsx';

function App() {
  const [tabContent, setTabContent] = useState('');

  function handleSelect(tabName) {
    console.log(tabName);
    setTabContent(tabName);
  }

  return (
    <div>
      <Header />
      <main>
        <Section id="core-concepts" title="Core Concepts">
          <CoreConcepts />
        </Section>
        
        <Section id="examples" title="Examples">
          <Examples onSelect={handleSelect} tabContent={tabContent} />
        </Section>

        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}

export default App;
