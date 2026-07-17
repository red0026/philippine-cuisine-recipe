let red = {
    name: "Rhidley",
    age: 23,
    loc: "rizal"
}
red.name = "scott"

let greeting= "hello im " + red.name
console.log(greeting)











function submit() {
    let w = 0;

    for (let i = 0; i < arguments.length; i++) {
        w += arguments[i];
    }
    w= w/arguments.length
    return w;
}
function buttonClick() {
    document.getElementById("result").innerHTML =
        submit(5, 20, 30);
}