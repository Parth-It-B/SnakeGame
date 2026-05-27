let product = (function (name , price ) {
   
    let stock = 10;

    return {
        name,
        price,

        buy(qty) {
            if (qty <= stock) {
                stock -= qty;
                console.log(`booked - ${stock} pieces left.`);
            }
            else {
                console.error(`We only have ${stock} pieces left.`);
            }
        },

        refill(qty) {
            stock += qty;
            console.log(`refilled the stock - ${stock} pieces now.`);
        },
    };
})();

let x = product("pown" , 19849)
x.buy(19999); 