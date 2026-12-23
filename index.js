import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import readline from "readline/promises";
import { stdin, stdout } from "process";

dotenv.config();

const readLineInterface = readline.createInterface({
    input:stdin,
    output:stdout
});

// let userInput = await readLineInterface.question("Enter your message: ");

// console.log("User Input:", userInput);

// readLineInterface.close();

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
});

// const aiMsg = await llm.invoke([
//     "Hey,How are you doing?",
// ])
// console.log(aiMsg);

while(true){
    let userInput = await readLineInterface.question("Enter your message: ");
    const response = await llm.stream([
        {
            role:"user",
            content: userInput
        }
    ]);

    // console.log("AI Response: ", response.content);

    for await(let chunk of response){
        // console.log(chunk.content);
        process.stdout.write(chunk.content);
    }

    process.stdout.write("\n");
}