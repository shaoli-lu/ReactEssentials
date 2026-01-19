import Header from '../components/Header/Header.jsx';
import { CORE_CONCEPTS } from '/data';
import CoreConcept from '../components/CoreConcept.jsx';
import TabButton from '../components/TabButton.jsx';   
import { useState } from 'react';
import { EXAMPLES } from './data.js';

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
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((concept) => (
              <CoreConcept key={concept.id} {...concept} />
            ))}
          </ul>
        </section>
        
        <section id="examples">
          <h2>Examples</h2>
          <menu>
                  <TabButton onSelect={() => handleSelect('Components')}>Components</TabButton>
                  <TabButton onSelect={() => handleSelect('JSX')}>JSX</TabButton>
                  <TabButton onSelect={() => handleSelect('Props')}>Props</TabButton>
                  <TabButton onSelect={() => handleSelect('State')}>State</TabButton>
          </menu>
          {tabContent && <div><h3>{tabContent} Example</h3></div>}
          <div id="tab-content">
            {!tabContent ? (<p>Please select a concept to see an example.</p>) : (
              <>
                <h3>{EXAMPLES[tabContent.toLowerCase()]?.title}</h3>
                <p>{EXAMPLES[tabContent.toLowerCase()]?.description}</p>
                <pre>
                  <code>{EXAMPLES[tabContent.toLowerCase()]?.code}</code>
                </pre>
              </>
            )}
          </div>

        </section>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}

export default App;
