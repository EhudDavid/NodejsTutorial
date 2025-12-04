// CommonJs, every file is a module by default
// Modules - Encapsulated Code (only share minimum)


const name = require('./4-names')
const sayHi = require('./5-utils')
const data = require('./alternative-flavor-6')


console.log(data)

sayHi('Javascript')
sayHi(name.Tech1)
sayHi(name.Tech2)

