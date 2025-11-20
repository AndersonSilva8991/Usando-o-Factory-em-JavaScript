function createbook(title, author, pages) {
    const book = {
    bookTitle: title,
    bookAuthor: author,
    bookPages: pages,
    }
return book
}

const book1 = createbook("Atomic Habits", "Anderson", 450)
console.log(book1)
const book2 = createbook("Matrix", "Não sei", "500")
book2.color = "Blue" // é possível adicionar novos atributos dinamicamente ao objeto
console.log(book2)