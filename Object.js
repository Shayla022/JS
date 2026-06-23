const user = {
    name: "Shayla",
    age: 23,
    email: "shayla@gmail.com"
}
//  console.log(user)


//  two methods

// dot notation method
// console.log(user.name)
// console.log(user.age)
// console.log(user.email)


// 2 square notation method
// console.log(user["name"])
// console.log(user["age"])


// user.name = "Shayla"
// user.isStudent = true
// console.log(user)


// Object.freeze(user)
// user.name = "Robin"  // can't change existing value
// user.isStudent = true // new key can't be added
// console.log(user)
 

// Object.seal(user)
// user.age = 30  // we can modify existing value
// user.isStudent = true 
// console.log(user) 



// const product = new Object()
// product.name = "Iphone"
// product.price = 10000
// product.isavailable = true
// product.catagory = "electronic"
// console.log(product)
// console.log(Object.keys(product))
// console.log(Object.values(product))
// console.log(Object.entries(product))
// console.log(product.hasOwnProperty("price"))


