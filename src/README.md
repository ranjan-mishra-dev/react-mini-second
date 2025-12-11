filter() is used in JavaScript (and React) to create a new array that contains only the items that match a condition.

✅ What _ means in JavaScript

The underscore is just a variable name.
It has no special meaning to JavaScript.

Developers use _ when they want to ignore a parameter.
🎯 In your code:
setTodos(todos.filter((_, index) => index !== indexToRemove));


filter() gives two arguments to the callback:
item → the current element
index → the index of that element

But in this case, you do NOT need the element, only the index.
So instead of writing:
todos.filter((item, index) => index !== indexToRemove)


We replace item with _ to show:
👉 This value exists but we don’t care about it.

<!--  -->


✅ What is e?
e is short for event.

Whenever something happens in React (typing, clicking, submitting),
React sends an event object to your function.

So this:
onChange={(e) => setTask(e.target.value)}


means:
👉 When typing happens, call this function and give me the event e.

✅ What is e.target?
target means which element triggered the event.
Example:
If you're typing in an <input>, that input is the target.

✅ What is e.target.value?

It means:
👉 Give me the current value inside the input box.

<!--  -->

✔ Normal function (hoisted)
sayHello();  // Works even before definition

function sayHello() {
  console.log("Hello");
}

❌ Arrow function (NOT hoisted)
sayHello();   // ❌ Error: Cannot access before initialization

const sayHello = () => {
  console.log("Hello");
};
This does NOT work.

Because:
👉 Arrow functions in a const are NOT hoisted
👉 They only exist after that line is executed

<!--  -->

Those ( and ) are used to wrap JSX inside a JavaScript expression.

JSX is not a simple value — it can be multiple lines.
So we wrap it with parentheses to:

✔ Make it clearer
✔ Avoid syntax errors
✔ Group multiple JSX lines together

The JSX parser gets confused.
So React uses parentheses to group the JSX block.

<!--  -->

❌ Wrong:
<button onClick={deleteTodo(index)}>❌</button>
This calls the function immediately when the component renders.

Meaning:

The deleteTodo function runs automatically
The item gets deleted without clicking the button
onClick receives the result instead of the function

React expects:

👉 A function, not the result of a function
But here you're executing the function during render.
✅ Correct:
<button onClick={() => deleteTodo(index)}>❌</button>

This gives React a function to run later.

() => deleteTodo(index) is a function that:
Does NOT run during render
Will run only when the button is clicked
Passes the index correctly

<!--  -->

| Syntax                 | Meaning                                 | Works?              |
| ---------------------- | --------------------------------------- | ------------------- |
| `() => (JSX)`          | Implicit return                         | ✔ Yes (recommended) |
| `() => { JSX }`        | No return statement → returns undefined | ❌ No                |
| `() => { return JSX }` | Explicit return                         | ✔ Yes               |

<!--  -->

