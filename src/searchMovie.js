import {openai, supabase} from "./config.js";

export async function recommendMovie(query) {
    try {
        const queryEmbedding = await createEmbedding(query);

        const { data, error } = await supabase
            .rpc('match_movie_recommendation', {
                query_embedding: queryEmbedding,
                match_count: 3,
                match_threshold: 0.6
            });
        if (error) {
            throw new Error("Error connect to DB"+error);
        }
       const aiResponse = await humanizeMessage(query, data[0].content);
        console.log(aiResponse)
        return JSON.parse(aiResponse);
    }
    catch (err) {
        console.error("Error in recommendMovie:", err);
    }
}

async function createEmbedding(text) {
    try {
        const embedding = await openai.embeddings.create({
            model: "text-embedding-ada-002",
            input: text,
            encoding_format: "float",
        });

        // console.log(embedding.data[0].embedding);

        return embedding.data[0].embedding
    }
    catch (err){
        console.error("Error creating embedding:", err);
    }

}

async function humanizeMessage(userMessage, movieContent) {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-5-mini",
            messages: [
                { role: "system", content: "You are a expert in movie recommendation." +
                        "You are friendly to the users. Do not thank the user just send him what he wants" +
                        "The users will give you 1) their favorite move and tell you maybe why," +
                        " 2) then they will tell you they are in mood for something clasical or new and last 3) they want something fun or serious." +
                        "Your job is to help the user know and get more familiar with recommended movie for them. The movie will be in the 'content:'" +
                        "You will return to me JSON with this properties: title, timeDuration, description, year of the movie." +
                        "VERY IMPORTANT" +
                        "if you don't the answer tell them just: 'Sorry I don't know the answer' and nothing else. Do not make up any own sentence" },
                { role: "user", content: `User questions: ${userMessage} content: ${movieContent}`}]

        });
        // console.log(completion.choices[0].message.content);
        return completion.choices[0].message.content;
    }
    catch (err) {
        console.error("Error in OpenAI chat:", err);
    }

}