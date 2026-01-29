import { supabase, openai} from "./config.js";

export async function recommendMovie(query) {
    try {
        const queryEmbedding = await createEmbedding(query);

        const { data, error } = await supabase
            .rpc('match_movie_recommendation', {
                query_embedding: queryEmbedding,
                match_count: 3,
                match_threshold: 0.6
            });
        console.log(data, error)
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


