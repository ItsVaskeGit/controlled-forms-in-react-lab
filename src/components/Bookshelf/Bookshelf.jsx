import { useState } from 'react';

const Bookshelf = () => {

    let currentTitle = '';
    let currentAuthor = '';

    const [books, setBooks] = useState([
        { title: 'Fourth Wing', author: 'Rebecca Yarros' },
        { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
    ]);

    function handleInputChange(event) {
        if(event.target.name === 'title') {
            currentTitle = event.target.value;
        }else if(event.target.name === "author") {
            currentAuthor = event.target.value;
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        setBooks([...books, {title: currentTitle, author: currentAuthor}]);
    }

    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="title" id="title" onChange={handleInputChange}/>
                    <input type="text" name="author" id="author" onChange={handleInputChange}/>
                    <button type="submit">Add</button>
                </form>
            </div>
            <div className="bookCardsDiv">
                <ul>
                    {books.map((entry, index) =>
                        <li key={index}>Title: {entry.title}, Author: {entry.author}</li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default Bookshelf;