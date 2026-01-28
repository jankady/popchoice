import { useState } from 'react'
import Header from './Header.jsx'
import {recommendMovie} from './searchMovie.js'


function App() {
    recommendMovie()
    const [page, setPage] = useState(1);

    function changePage(e) {
        e.preventDefault()

        if (page === 1){
            const favMovieFeild = document.getElementById("favMovie").value;
            const typeField = document.getElementById("type").value;
            const funField = document.getElementById("fun").value;
            console.log(favMovieFeild, typeField, funField)
            recommendMovie(favMovieFeild)
            setPage(2)
        }
        else {
            setPage(1)
        }

    }
    return (
    <>
        <Header/>
        {page === 1 &&
        <form id="mainForm">
            <label for="favMovie">What’s your favorite movie and why?</label>
            <textarea type="text" required id="favMovie" placeholder="The Shawshank Redemption Because it taught me to never give up hope no matter how hard life gets"></textarea>
            <label for="type" >Are you in the mood for something
                new or a classic?</label>
            <textarea type="text" required id="type" placeholder="I want to watch movies that were released after 1990"></textarea>
            <label for="fun">Do you wanna have fun or do you want something serious?</label>
            <textarea type="text" required id="fun" placeholder="I want to watch something stupid and fun"></textarea>
            <button type="submit" onClick={(e) => changePage(e)}>Let’s Go</button>
        </form>}
    </>
  )
}

export default App
