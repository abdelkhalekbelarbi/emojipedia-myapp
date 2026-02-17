import React from "react";
import emojipedia from "./emojipedia";
import Entry from "./Entery";
function App() {
  return (
    <div>
      <h1>
        <span>emojipedia abdelkhalek</span>
      </h1>
      <dl className="dictionary">
        {emojipedia.map(function CreateEntry(belarbi) {
            return(
             <Entry  
             id={belarbi.id}
             emoji={belarbi.emoji}
             name={belarbi.name}
             meaning={belarbi.meaning}
             />
            )
        })}
      </dl>
    </div>
  );
}

export default App;
