import TabButton from './TabButton.jsx';
import { EXAMPLES } from '../src/data.js';

export default function Examples({ onSelect, tabContent }) {
  return (
    <>
      <menu>
        <TabButton onSelect={() => onSelect('Components')}>Components</TabButton>
        <TabButton onSelect={() => onSelect('JSX')}>JSX</TabButton>
        <TabButton onSelect={() => onSelect('Props')}>Props</TabButton>
        <TabButton onSelect={() => onSelect('State')}>State</TabButton>
      </menu>
      <div id="tab-content">
        {!tabContent ? (
          <p>Please select a concept to see an example.</p>
        ) : (
          <>
            <h3>{EXAMPLES[tabContent.toLowerCase()]?.title}</h3>
            <p>{EXAMPLES[tabContent.toLowerCase()]?.description}</p>
            <pre>
              <code>{EXAMPLES[tabContent.toLowerCase()]?.code}</code>
            </pre>
          </>
        )}
      </div>
    </>
  );
}