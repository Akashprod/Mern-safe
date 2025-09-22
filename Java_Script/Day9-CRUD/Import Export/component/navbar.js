function navbar(){
    return `
    <div id="navbar_import">
        <h1>Home</h1>
        <div id="options">
            <h3><a href="./cart.html">Cart</a></h3>
            <h3><a href="./payment.html">payment</a></h3>
        </div>
    </div>`
}

// we are writing this in backticks because we want to return HTML code, if we didn't use backticks, JS will not understand it as HTML and will throw an error.

export function even(){
    console.log("even");
}

export default navbar;