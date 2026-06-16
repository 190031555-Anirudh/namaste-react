const nested = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hi I am nested html"),
    React.createElement("h2", {}, "Hi I am nested html2"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Hi I am nested html"),
    React.createElement("h2", {}, "Hi I am nested html2"),
  ]),
);

// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "title" },
//   "Hello World From React",
// );

console.log(nested);
const root = ReactDOM.createRoot(document.getElementById("header"));

root.render(nested);
