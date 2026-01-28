import { useState } from 'react'
import Header from './Header.jsx'
import { supabase, openai} from "./config.js";

function App() {

    return (
    <>
        <Header/>
        <form id="mainForm">
            <label for="favMovie">What’s your favorite movie and why?</label>
            <textarea type="text" id="favMovie" placeholder="The Shawshank Redemption Because it taught me to never give up hope no matter how hard life gets"></textarea>
            <label for="type">Are you in the mood for something
                new or a classic?</label>
            <textarea type="text" id="type" placeholder="I want to watch movies that were released after 1990"></textarea>
            <label for="fun">Do you wanna have fun or do you want something serious?</label>
            <textarea type="text" id="fun" placeholder="I want to watch something stupid and fun"></textarea>
            <button type="submit">Let’s Go</button>
        </form>
    </>
  )
}

export default App
