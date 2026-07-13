// console.log('Hello world');
// console.error('This is an error');
// console.warn('This is a warning');
//(check mdn console for more details on use of console) 

// const age = 30;
// age = 31;

// console.log(age)

//(Learning strings)

// const name = 'John'
// const age = '30'

// concatenation
// template string
// console.log(`my name is ${name} and i am ${age}`)
// const hello = `my name is ${name} and i am ${age}`;

// console.log(hello);  

//(Part 2)


//Arrays - variables that hold multiple values

//const fruits = [ 'apples', 'oranges', 'bananas'];

//fruits[3] = 'grapes';
//fruits.push('mangoes'); //to add to the end
//fruits.unshift('strawberries'); //to add to the beginning
//fruits.pop(); //to take the last one off

//console.log(Array.isArray('fruits')); //(to check if the object in second bracket is an array)

//console.log(fruits.indexOf('oranges')); //to check index number
//console.log(fruits);

//end of Array//

//Object literals - they are value pairs
const person= {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    hobbies: ['dancing', 'sleeping', 'praying'],
    adress: {
        street: '50, Main Street',
        city: 'Ibadan',
        state: 'Oyo' 
    }
}

//console.log(person.firstName, person.lastName); //(you can log more than one thing)
//console.log(person.hobbies[1]); 

const { firstName, lastName} = person;
console.log (firstName);

// const todos = [
//     {
//         id: 1,
//         text: 'Take out trash',
//         isCompleted: true
//     },
//     {
//         id: 2,
//         text: 'Meeting with boss',
//         isCompleted: true
//     },
//     {
//         id: 3,
//         text: 'Dentist appointment',
//         isCompleted: false
//     },
// ];

//console.log(todos [1].text)
//const todosJSON = JSON.stringify(todos);
//console.log(todosJSON);

// End 

// for loop
//for (let i = 0; i < 10; i++) //(if i should get to number 10 then i <= 10) 
// {
//     console.log (`For Loop Number: ${i}`);
// }

// while loop
// let i = 0;
// while (i < 10) {
// console.log (`While Loop Number: ${i}`);
// i++;
// }

// for (let i = 0; i < todos.length; i++) {
//     console.log (todos[i].text);
// }

// or

// for(let todo of todos) {
//     console.log(todo.id);
// }

//end

//forEach, Map, Filter
// todos.forEach(function(todo) {
// console.log(todo.text)
// });


// const todoText = todos.map (function(todo) {
// return todo.text;
// });

// console.log (todoText);

// const todoCompleted = todos.filter (function(todo) {
//     return todo.isCompleted === true;
//     }).map (function(todo) {
//         return todo.text;
//     })

// console.log (todoCompleted);   

// end

// const x = 4;
// const y = 11;

// if (x === 10) {
//     console.log ('x is 10');
// } else if (x > 10) {
//     console.log('x is greater than 10');
// } else {
//     console.log('x is less than 10');
// }

// if (x > 5 || y > 10) //(|| means or) (and is represented with &&)
//     {
//         console.log ('x is more than 5 or y is more than 10');
//     }

// const x = 10;

// const color = x > 10 ? 'red' : 'blue';

// console.log(color);

// const x = 11;

// const color = x > 10 ? 'red' : 'blue';

// switch(color) {
//     case 'red':
//         console.log('color is red');
//         break;
//     case 'blue':
//         console.log('color is blue');
//         break;
//     default:
//         console.log('color is NOT red or blue');
//         break;
// }

//end

//Functions 

// function addNums (num1, num2) {
//     console.log(num1 + num2);
// }

// addNums(5,4);

// function addNums (num1 = 1, num2 = 1){
//     return num1 + num2;
// }

// console.log(addNums(5, 5));

//end

//Constructor Functions and Prototypes
//Constructor
// function Person(firstName, lastName, dob) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.dob = new Date(dob); //new date to bring out full date 
//     this.getBirthYear = function() {
//         return this.dob.getFullYear();
//     }
//     this.getFullName = function(){
//         return `${this.firstName} ${this.lastName}`;
//     }
// }

// //Prototype
// Person.prototype.getBirthYear = function (){
//     return this.dob.getFullYear(); 
// }

// Person.prototype.getFullName = function (){
//     return `${this.firstName} ${this.lastName}`
// }

// //Instantiate Object
// const person1 = new Person ('John', 'Doe', '4-3-1980');

// //Class (doing the same thing as constructor but in a prettier way)
// class Person {
//     constructor(firstName, lastName, dob) {
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.dob = new Date(dob); 
//     }

//     getBirthYear() {
//         return this.dob.getFullYear();    
//     }

//     getFullName() {
//         return `${this.firstName} ${this.lastName}`
//     }
//     }


// console.log(person1.getBirthYear());
// console.log(person1.getFullName());
// // console.log(person1.dob);

//End

//Dom Selectors
//Single Element
// console.log(document.getElementById('my-form'));
// console.log(document.querySelector('h1'));

// //Multiple Element
// console.log(document.querySelectorAll('item'));

//Dom Manipulation
// const ul = document.querySelector('.items');

// ul.remove(); 
// ul.lastElementChild.remove();
// ul.firstElementChild.textContent = 'Hello';
// ul.children[1].innerText = 'Brad';
// ul.lastElementChild.innerHTML = '<h4>Hi</h4>';

// const btn = document.querySelector('.btn');
// btn.style.background = 'red';

// const btn = document.querySelector('.btn');

// btn.addEventListener('click', (e) => {
//     e.preventDefault();
//     // console.log('click');
//     document.querySelector('#my-form').style.background = '#ccc';
// });

const myForm = document.querySelector('#my-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const msg = document.querySelector('.msg');
const userList= document.querySelector('#users');

myForm.addEventListener('submit', onSubmit);

function onSubmit(e) {
    e.preventDefault();

    console.log(nameInput.value);

    if(nameInput.value === '' || emailInput.value === '') {
        msg.classList.add('error');
        msg.innerHTML = 'Please enter all fields',

        setTimeout(() => msg.remove(), 3000);
    } else{
        const li = document.createElement('li');
        li.appendChild(document.createTextNode(`$
            {nameInput.value} : ${emailInput.value}`));

            userList.appendChild(li);

//Clear field 
nameInput.value = '';
emailInput.value = '';
    }
}