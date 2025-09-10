inventory = [ 
    {sku: "Sku-001",name: "Sparkly Phone Case",price: 12.00,stock: 40},
    {sku: "Sku-002",name: "Sneakers",price: 70.00,stock: 30},
    {sku: "Sku-003",name: "Eraser",price: 2.00,stock: 10},
    {sku: "Sku-004",name: "Pencil",price: 1.25,stock: 50}
]

inventory.forEach(obj =>console.log(`Name: ${obj.name}`));

newObject = {sku:"125",name:"eli",price:12.23}
inventory.push(newObject)
console.log(inventory)
