# `react-localstorage`

> Simple React hook for localStorage state with sync and serialization.

## Install

```sh
npm install react-localstorage
```

## Usage

```jsx
import { useLocalStorage } from "react-localstorage";

function Workspace() {
  const [workspace, setWorkspace] = useLocalStorage("primaryWorkspace");

  return (
    <div>
      <p>Primary workspace: {workspace || "None"}</p>
      <button onClick={() => setWorkspace("Alpha")}>Alpha</button>
      <button onClick={() => setWorkspace("Beta")}>Beta</button>
    </div>
  );
}
```

- Syncs across tabs/components
- Type-safe with generics
- Value safety when missing or invalid
- Safe serialization/deserialization
