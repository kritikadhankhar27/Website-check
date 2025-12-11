function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a / b;
  return a * b;
}

function App() {
  console.log("Add:", add(10, 5));
  console.log("Sub:", sub(10, 5));

  return (
    <div>
      <h1>Conflict Demo</h1>
      <p>Open console to see results</p>
    </div>
  );
}

export default App;
