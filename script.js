// Question 1
class Student {
    constructor(name, age , grades) {
        this.name = name;
        this.age = age;
        this.grades = grades || [];
    }

    // Question 2
    addGrade(grade){
        if(isNaN(grade) || grade < 1 || grade > 20){
            console.log("Grade must be between 1 and 20");
            return 
        }else{
            this.grades.push(grade);
        }
    }
    getAverageGrade(){
        const sommeNotes = this.grades.reduce((acc , total)=> acc + total , 0)
        const moyenne = sommeNotes / this.grades.length;
        return moyenne.toFixed(2);
    }
}


// Question 3
const students = [];
const student1 = new Student('Imran', 25 , [12,13,14]); 
const student2 = new Student('Cheroud', 12 ,[16,17,18]); 
const student3 = new Student('Begdouri', 24 ,[18,19,20]); 
const student4 = new Student('Said', 24 ,[11,10,10]); 

students.push(student1,student2,student3 , student4);


// Question 4
for(let i=0; i<students.length;i++){
  const nom = students[i].name;
  const moyenne = students[i].getAverageGrade(); 
  document.write("<h1>Liste des étudiants</h1>")
  document.write(`<p> Nom : ${nom} - Moyenne : ${moyenne}</p>`);
}



// Question 5
const notesEtudiants = students.map((etudient)=>(
    +(etudient.getAverageGrade())
))
const averageEtudients = notesEtudiants.reduce((acc,total)=>acc+total , 0) / notesEtudiants.length;
console.log(averageEtudients);

// Question 6
function rechercherEtudiant(nom){
    const etudient = students.find((etudient)=>etudient.name == nom)
    if(etudient){
        return etudient
    }else{
        console.log("il n'existe pas ce etudiant");
    }
}
console.log(rechercherEtudiant("Imran"));


// Question 7
const etudientPlus12 = students.filter((etudiant)=>{
    if(etudiant.getAverageGrade()>=12){
        return etudiant
    }
    return
})

// Question 8
console.log(etudientPlus12);




/////////////////// Exercice 2 ///////////////////////
// Question 1

class Book {
    constructor(titre , author , year){
        this.titre = titre ;
        this.author = author ;
        this.year = year ;
     }

}

// Question 2
class Library {
    constructor(books){
        this.books = books ;
    }
    addBook(book){
        this.books.push(book);
    }
    findBooksByAuthor(author){
        return this.books.filter((book)=> book.author === author)[0]
    }

    displaySummary(){
        this.books.forEach((book)=>{
            console.log(`titre de livre : ${book.titre} \n auteur du livre : ${book.author}`)
        })
    }

    countBooksByAuthor(author){
        return this.books.filter((book)=> book.author === author).length
    }

    getOldestBook(){
        let oldestBook = null;
        for(let i = 0 ; i<this.books.length ; i++){
            if(this.books[i].year < oldestBook){
                oldestBook = i;
            }
        }
        return this.books[oldestBook];
    }

    removeBook(title){
        this.books = this.books.filter((book)=> book.title !== title);
        console.log("la list des livres aprés la suppression est :"+ this.books);
    }
}


// Question 3
const library = new Library([]);
library.addBook(new Book("livre1", "Imran", 1997));
library.addBook(new Book("livre2", "Cheroud", 1960));
library.addBook(new Book("livre3", "Begdouti", 1925));
console.log(library.findBooksByAuthor("Imran"))  


//////////////////// Exercice 3 ///////////////////////

// Question 1
class Product {
    constructor(name,price , category){
        this.name = name;
        this.price = price;
        this.category = category;
    }
}


// Question 2
class Store {
    constructor(inventory){
        this.inventory = inventory || [];
    }

    addProduct(product){
        this.inventory.push(product);
    }

    filterByCategory(category){
        return this.inventory.filter((product)=>product.category === category);
    }

    calculateTotalInventoryValue(){
        return this.inventory.reduce((acc,total)=>acc+total.price , 0);
    }

    displayInventory(){
        this.inventory.forEach((product)=>{
            console.log(`Nom: ${product.name} - Prix: ${product.price} - Categorie: ${product.category}`);
        })
    }

    searchByName(nom){
        return this.inventory.filter((product)=> product.name === nom);
    }

    filterByPrice(min , max){
        return this.filter((product)=> product.price >= min && product.price <= max)
    }

    mostExpensiveProduct(){
        let mostExpensive = 0
        for(let i = 0 ; i<this.inventory.length ; i++){
            if(this.inventory[i].price > mostExpensive){
                mostExpensive = i 
            }
        }
        return this.inventory[mostExpensive];
    }

    averagePrice(){
        const sumPrices = this.inventory.map((product)=>product.price).reduce((acc , total)=> acc + total , 0);
        return (sumPrices/this.inventory.length).toFixed(2);
    }
}

///////////////// Exercice 4 ///////////////////////


const monthlySales = [1200, 1500, 1700, 1300, 2100, 800, 900, 1800, 1900, 2500, 2300,1600];

// Question 1
function calculateTotalSales(sales){
    return sales.reduce((acc , total) => acc + total ,0)
}

console.log("la totla des ventes est : " ,calculateTotalSales(monthlySales));


// Question 2
function calculateMonthlyAverages(sales){
    const avaregeSales = calculateTotalSales(sales) / sales.length;
    return avaregeSales
}

console.log("la moyenne des ventes est : " ,calculateMonthlyAverages(monthlySales));

// Question 3

function findBestMonth(sales){
    let bestMonth = 0;
    for(let i = 0 ; i<sales.length ; i++){
        if(sales[i] > sales[bestMonth]){
            bestMonth = i;
        }
    }
    return bestMonth;
}

console.log("le meilleur mois est : " ,findBestMonth(monthlySales));

// Question 4
function filterLowMonths(sales , threshold){
   return sales.filter((sale)=> sale < threshold);
}

console.log(filterLowMonths(monthlySales , 2000));


// Question 6 
function calculateMonthlyGrowth(sales){
    const growthRates = [];
    for(let i = 1 ; i<sales.length ; i++){
        growthRates.push((sales[i]-sales[i-1]));
    }
    return growthRates;
}

console.log(calculateMonthlyGrowth(monthlySales));




/////////////// Exercice 5 ///////////////////////

// Question 1
const grades = [12, 8, 15, 18, 10, 14, 9, 13, 17, 7, 20]; 
function findMaxGrade(grades){
    return Math.max(...grades);
}

console.log(findMaxGrade(grades));


// Question 2
function findMinGrade(grades){
    return Math.min(...grades);
}
console.log(findMinGrade(grades));

// Question 3
function calculateAverageGrade(grades){
    const sumGrades = grades.reduce((acc , total)=> acc + total , 0);
    return (sumGrades/grades.length).toFixed(2);
}
console.log(calculateAverageGrade(grades));

// Question 4
function sortGrades(grades){
    return grades.sort((a,b)=> a-b);
}
console.log(sortGrades(grades)); 

// Question 5
function filterPassingGrades(grades , passingGrade){
    return grades.filter((grade)=> grade >= passingGrade);
}
console.log(filterPassingGrades(grades , 12));

// Question 6
function addGrade(grades , newGrade){
    grades.push(newGrade);
    return grades;
}
console.log(addGrade(grades , 19));


// Question 7
function removeGrade(grades , gradeToRemove){
    grades.splice(gradeToRemove , 1);
    return grades;
}
console.log(removeGrade(grades , 3));



///////////////////// Exercice 6 /////////////////////////////

const inventory = [
{ name: "Apple", quantity: 50, price: 0.5 },
{ name: "Banana", quantity: 30, price: 0.2 },
{ name: "Orange", quantity: 20, price: 0.8 },
{ name: "Mango", quantity: 15, price: 1.5 },
{ name: "Grapes", quantity: 40, price: 1.0 }
]; 


// Question 1
function calculateTotalValue(inventory){
    return inventory.map((item)=>(item.quantity * item-price)).reduce((acc , total)=> acc + total , 0);
}

// Question 2
function sortByQuantity(inventory){
    return inventory.sort((a,b)=> a.quantity - b.quantity);
}

// Question 3
function filterLowStock(inventory , threshold){
    return inventory.filter((item)=> item.quantity < threshold);
}

// Question 4
function restockProduct(inventory, productName, amount){
    for(let i = 0 ; i<inventory.length ; i++){
        if(inventory[i].name === productName){
            inventory[i].quantity += amount;
            break;
        }
    }
}


// Question 5
function findMostExpensiveProduct(inventory){
    console.log(inventory);
    let plusEleve = 0;
    for(let i = 0 ; i<inventory.length ; i++){
        if(inventory[i].price > plusEleve){
            plusEleve = i;
        }
    }
    return inventory[plusEleve];
}
console.log(findMostExpensiveProduct(inventory))


// Question 6

function removeOutOfStockProducts(inventory){
    return inventory.filter((item)=> item.quantity > 0);
}