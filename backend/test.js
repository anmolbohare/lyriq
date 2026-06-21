import validator from 'validator'
console.log(validator.isEmail('abc'))
console.log(validator.isEmail('abc@abc.com'))
console.log(validator.isEmail('test@gmail.com'))