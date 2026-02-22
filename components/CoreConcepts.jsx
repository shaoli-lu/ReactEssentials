import { CORE_CONCEPTS } from '/data';
import CoreConcept from './CoreConcept.jsx';

export default function CoreConcepts() {
  return (
    <ul>
      {CORE_CONCEPTS.map((concept) => (
        <CoreConcept key={concept.id} {...concept} />
      ))}
    </ul>
  );
}