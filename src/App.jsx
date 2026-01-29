import { useState } from 'react'
import Header from './Header.jsx'
import {recommendMovie} from './searchMovie.js'


function App() {
    const [page, setPage] = useState(1);

    const movieRecommendation = {
        title: "",
        timeDuration: "",
        description: "",
        year: "",
        image: ""
    }
   async function changePage(e) {
        e.preventDefault()

        if (page === 1){
            const favMovieFeild = document.getElementById("favMovie").value;
            const typeField = document.getElementById("type").value;
            const funField = document.getElementById("fun").value;
            if (favMovieFeild === "" || typeField === "" || funField === "") {
                alert("Please fill in all fields.");
                return;
            }
            document.getElementById('mainContent').innerHTML = "<h2>Loading...</h2>"
            const total = favMovieFeild + " " + typeField + " " + funField
            const responseJson = await recommendMovie(total)
            setPage(2)
        }
        else {
            setPage(1)
        }

    }
    return (
    <>
        <Header/>
        <div id="mainContent">
            {page === 1 &&
                <form id="mainForm">
                    <label for="favMovie">What’s your favorite movie and why?</label>
                    <textarea type="text" defaultValue='The Shawshank Redemption Because it taught me to never give up hope' required id="favMovie"
                              placeholder="The Shawshank Redemption Because it taught me to never give up hope no matter how hard life gets"></textarea>
                    <label for="type" >Are you in the mood for something
                        new or a classic?</label>
                    <textarea type="text" defaultValue='I want to watch movies that were released after 1990'
                              required id="type" placeholder="I want to watch movies that were released after 1990"></textarea>
                    <label for="fun">Do you wanna have fun or do you want something serious?</label>
                    <textarea type="text" defaultValue='I want to watch something stupid and fun' required id="fun"
                              placeholder="I want to watch something stupid and fun"></textarea>
                    <button type="submit" onClick={(e) => changePage(e)}>Let’s Go</button>
                </form>}
            {page === 2 &&
                <div id="recommendationPage">
                    <h2>{movieRecommendation.title} ({movieRecommendation.year})</h2>
                    <img src={movieRecommendation.image}/>
                    <p><strong>Duration:</strong> {movieRecommendation.timeDuration} minutes</p>
                    <p>{movieRecommendation.description}</p>
                    <button onClick={(e) => changePage(e)}>Go Again</button>
                </div>
            }
        </div>


    </>
  )
}

export default App
