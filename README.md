# react-localstorage

A simple React hook for localStorage state with sync and serialization.

## Features

- Syncs across tabs/components
- Type-safe with generics
- Value safety when missing or invalid
- Safe serialization/deserialization

## Installation:

```bash
npm install react-localstorage
```

## Usage:

```jsx
import { useLocalStorage } from "react-localstorage";

function Workspace() {
  const [workspace, setWorkspace, removeWorkspace] =
    useLocalStorage<string>("primaryWorkspace");

  return (
    <div>
      <p>Primary workspace: {workspace ?? "None"}</p>
      <button onClick={() => setWorkspace("Alpha")}>Alpha</button>
      <button onClick={() => setWorkspace("Beta")}>Beta</button>
      <button onClick={removeWorkspace}>Clear</button>
    </div>
  );
}
```
