import { useState } from 'react'
import Header from './Header.jsx'
import {recommendMovie} from './searchMovie.js'


function App() {
    const [page, setPage] = useState(1);

    const [movieRecommendation, setMovieRecommendation] = useState( {
        title: "",
        timeDuration: "",
        description: "",
        year: "",
        image: ""
    })
    const [isLoading, setIsLoading] = useState(false);

    async function fetchMoviePoster(title) {
        try {
            const url = `https://api.themoviedb.org/3/search/movie?query=${title}&include_adult=true&language=en-US&page=1`;
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`

                }
            }
            const response = await fetch(url, options);
            const data = await response.json();
            console.log(data.results[0].poster_path)
            const posterUrl = `https://image.tmdb.org/t/p/original/${data.results[0].poster_path}`;
            return posterUrl;
        }
        catch (err){
            console.error("Error fetching movie poster:", err);
        }

    }

   async function changePage(e) {
        e.preventDefault()
        setIsLoading(!isLoading);
        if (page === 1){
            const favMovieFeild = document.getElementById("favMovie").value;
            const typeField = document.getElementById("type").value;
            const funField = document.getElementById("fun").value;
            if (favMovieFeild === "" || typeField === "" || funField === "") {
                alert("Please fill in all fields.");
                return;
            }
            const total = favMovieFeild + " " + typeField + " " + funField
            const responseJson = await recommendMovie(total)
            const poster = await fetchMoviePoster(responseJson.title)

            setMovieRecommendation({
                title: responseJson.title,
                timeDuration: responseJson.timeDuration,
                description: responseJson.description,
                year: responseJson.year,
                image: poster
            })


            setPage(2)
        }
        else {
            setIsLoading(false)
            setPage(1)
        }

    }
    return (
    <>
        <Header/>
        <div id="mainContent">
            {page === 1 && !isLoading &&
                <form id="mainForm">
                    <label for="favMovie">What’s your favorite movie and why?</label>
                    <textarea type="text"  required id="favMovie"
                              placeholder="The Shawshank Redemption Because it taught me to never give up hope no matter how hard life gets"></textarea>
                    <label for="type" >Are you in the mood for something
                        new or a classic?</label>
                    <textarea type="text"
                              required id="type" placeholder="I want to watch movies that were released after 1990"></textarea>
                    <label for="fun">Do you wanna have fun or do you want something serious?</label>
                    <textarea type="text"  required id="fun"
                              placeholder="I want to watch something stupid and fun"></textarea>
                    <button type="submit" onClick={(e) => changePage(e)}>Let’s Go</button>
                </form>}
            {page === 1 && isLoading &&
                <h2 >Loading...</h2>}
                {page === 2 &&
                <div id="recommendationPage" aria-live='polite'>
                    <h2 >{movieRecommendation.title} ({movieRecommendation.year})</h2>
                    <img class="img-poster" src={movieRecommendation.image} alt={"Poster of" + movieRecommendation.title}/>
                    <p class='duration'><strong>Duration:</strong> {movieRecommendation.timeDuration} minutes</p>
                    <p>{movieRecommendation.description}</p>
                    <button type='button' onClick={(e) => changePage(e)}>Go Again</button>
                </div>
            }
        </div>


    </>
  )
}

export default App
