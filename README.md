# Getting Started with Webflow Code Components

Setup your React project

```
npx create-react-app code-components`
cd code-components
```

Create a Webflow configuration file: webflow.json

```
{
    "library": {
        "name": "<Your Library Name>",
        "components": ["./src/**/*.webflow.@(js|jsx|mjs|ts|tsx)"]
    }
}
```

Go to src folder and create a new file called Demo.tsx, this is the react component that will be used in Webflow.

```
import * as React from "react";

interface DemoProps {
  text: string;
  variant: 'Light' | 'Dark';
}

export const Demo = ({ text, variant }: DemoProps) => (
  <span
    style={{
      backgroundColor: variant === 'Light' ? '#eee' : '#000',
      borderRadius: '1em',
      color: variant === 'Light' ? '#000' : '#fff',
      display: 'inline-block',
      fontSize: '14px',
      lineHeight: 2,
      padding: '0 1em',
    }}
  >
    {text}
  </span>
);
```

Create a code component definition file to map a React component to a Webflow component in the src folder called Demo.webflow.tsx

```
import { Demo } from './Demo';
import { props } from '@webflow/data-types';
import { declareComponent } from '@webflow/react';

export default declareComponent(Demo, {
    name: 'Demo',
    description: 'A demo component',
    group: 'Info',
    props: {
        text: props.Text({
            name: "Text",
            defaultValue: "Hello World",
        }),
        variant: props.Variant({
            name: "Variant",
            options: ["Light", "Dark"],
            defaultValue: "Light",
        }),
    },
});
```

Share your library to Webflow

```
npx webflow library share
```

### Testing locally

in the file App.js, import the Demo component and use it in the render method

```
import './App.css';
import {Demo} from './Demo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Demo text="Hello World" variant="Light" />
        <div style={{ height: 16 }} />
        <Demo text="Hello Dark" variant="Dark" />
      </header>
    </div>
  );
}

export default App;
```

Run the project

```
npm start
```

This will start the project on http://localhost:3000/

