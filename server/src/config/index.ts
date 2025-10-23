import dotenv from "dotenv"

dotenv.config()

export const config ={
    openAiApi:process.env.OPENAI_API_KEY || ""
}