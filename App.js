import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { filterTopics } from "./src/filterTopics.mjs";

const lessons = [
  { id: "jsx", label: "JSX", description: "Write interface markup in JavaScript." },
  { id: "components", label: "Components", description: "Compose a screen from reusable pieces." },
  { id: "state", label: "State", description: "Make the interface respond to interactions." },
  { id: "lists", label: "Lists & filtering", description: "Render and filter a collection." },
];

const topics = ["JSX", "Components", "Props", "State", "Events", "Lists"];

function Example({ title, children, code }) {
  return (
    <section className="example">
      <h3>{title}</h3>
      <div className="preview">{children}</div>
      <pre><code>{code}</code></pre>
    </section>
  );
}

function HeadingComponent1() {
  return <h1>Hello Functional Component 1</h1>;
}

function HeadingComponent() {
  return (
    <div>
      <HeadingComponent1 />
      <h1>Hello Functional Component</h1>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <Example
      title="Try a counter"
      code={'const [count, setCount] = useState(0);\n<button onClick={() => setCount(value => value + 1)}>Add one</button>'}
    >
      <p>Count: <output aria-live="polite">{count}</output></p>
      <div className="actions">
        <button type="button" onClick={() => setCount(value => value - 1)}>Subtract one</button>
        <button type="button" onClick={() => setCount(value => value + 1)}>Add one</button>
        <button type="button" onClick={() => setCount(0)}>Reset</button>
      </div>
    </Example>
  );
}

function TopicList() {
  const [query, setQuery] = useState("");
  const matchingTopics = filterTopics(topics, query);

  return (
    <Example
      title="Find a topic"
      code={'const matchingTopics = filterTopics(topics, query);\nmatchingTopics.map(topic => <li key={topic}>{topic}</li>)'}
    >
      <label htmlFor="topic-search">Filter topics</label>
      <input id="topic-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try state" />
      {matchingTopics.length > 0
        ? <ul>{matchingTopics.map(topic => <li key={topic}>{topic}</li>)}</ul>
        : <p>No matching topics.</p>}
    </Example>
  );
}

function Lesson({ id }) {
  if (id === "jsx") {
    return (
      <Example title="A JSX element" code={'const heading = <h1 className="heading">Hello JSX</h1>;'}>
        <h1 className="heading">Hello JSX</h1>
      </Example>
    );
  }
  if (id === "components") {
    return (
      <Example
        title="Components inside components"
        code={'function HeadingComponent() {\n  return <div><HeadingComponent1 /><h1>Hello Functional Component</h1></div>;\n}'}
      >
        <HeadingComponent />
      </Example>
    );
  }
  if (id === "state") return <Counter />;
  return <TopicList />;
}

function App() {
  const [selectedId, setSelectedId] = useState("jsx");
  const selectedLesson = lessons.find(lesson => lesson.id === selectedId);

  return (
    <main className="app">
      <header>
        <p className="eyebrow">REACT PLAYGROUND</p>
        <h1>React learning playground</h1>
        <p>Explore small examples, change the code, and see what happens.</p>
      </header>
      <div className="workspace">
        <nav aria-label="Lessons">
          <h2>Lessons</h2>
          {lessons.map(lesson => (
            <button
              key={lesson.id}
              type="button"
              className={selectedId === lesson.id ? "lesson selected" : "lesson"}
              aria-pressed={selectedId === lesson.id}
              onClick={() => setSelectedId(lesson.id)}
            >
              <strong>{lesson.label}</strong>
              <span>{lesson.description}</span>
            </button>
          ))}
        </nav>
        <article>
          <p className="eyebrow">LESSON</p>
          <h2>{selectedLesson.label}</h2>
          <p>{selectedLesson.description}</p>
          <Lesson id={selectedId} />
        </article>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
