/**
 * <div id = "parent">
 *   <div id = "child">
 *       <h1>I am h1 tag</h1>
 *        <h1>I am h1 tag</h1>
 * </div>
 *   <div id = "child2">
 *       <h1>I am h1 tag</h1>
 *        <h1>I am h1 tag</h1>
 * </div>
 * </div>
 */
import React from "react";
// import ReactDOM from "react-dom"; // earlier we are using this but now this is
//  deprecated so we usE "react-dom/client"
import ReactDOM from "react-dom/client";


const parent = React.createElement("div",{id:"parent"},[
    React.createElement("div",
        {id:"child"},[
    React.createElement("h1",{},"I am h1 tag"),
     React.createElement("h2",{},"I am h2 tag"), 
    ]),
    React.createElement("div",
        {id:"child2"},[
     React.createElement("h1",{},"I am h1 tag"),
     React.createElement("h2",{},"I am h2 tag"), 
    ]),
]);

const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "Abc" }, // we can add attributes also
  "hello world react!"
);

console.log(heading); //returns an object
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
console.log(parent);
//root.render(heading);
