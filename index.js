function addToBank(number) {
    bank.push(number);
    render();
}

function sort() {
    const number = bank.shift ();
    if(number%2===0) {
        evens.push(number);
    }else{
        odds.push(number);
    }
    }

function sortOne() {
    sort();
    render();
}

function sortAll() {
    while(bank.length) {
        sort();
    }
    render();
}

function numberForm() {
    const $form = document.createElement("form");
    $form.innerHTML = `
    <p>
    Add number to bank
    <input name="number" type="number"/>
    </p>
    <button type="submit" data-action="add" Add</button>
    <button type="submit" data-action="sortOne">Sort One</button>
    <button type="submit" data-action=sortAll">Sort all of them</button>
    `;

    $form.addEventListener("submit", (event) => {

    })
}

$form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    if(action === "add") {
        const data = new FormData($form);
        const number = data.get("number");
        if (number===null || number ==="") return;

    addToBank(+number);
    }else if(action==="sortOne") {
        sortOne();
    } else if (action==="sortAll") {
        sortAll();
    }
    });

    return $form;





function render () {
    const $app=document.querySelector("#app");
    $app.innerHTML = `
    <h1>Odds and Events</h1>
    <numberForm></numberForm>
    <numberBank id="bank"></numberBank>
    <numberBank id="odds"></numberBank>
    <numberBank id="evens"></numberBank>
    `;

    $app.querySelector("numberForm").replaceWith(numberForm());
    $app.querySelector("numberBank#bank").replaceWith(numberBank("bank",bank));
    $app.querySelector("numberBank#odds").replaceWith(numberBank("odds",odds));
    $app
        .querySelector("numberBank#evens")
        .replaceWith(numberBank("evens", evens));
}
render();