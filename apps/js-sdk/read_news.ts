import * as fs from 'fs';


const rawData = fs.readFileSync('results.jsonl', 'utf-8');


const lines = rawData.trim().split('\n');

console.log(`\nFound ${lines.length} pages of data. Here are the stories:\n`);
console.log("---------------------------------------------------");


lines.forEach((line, index) => {
    try {
        const page = JSON.parse(line);
        const metadata = page.metadata || {};
        
        // Only print if we found a title
        if (metadata.title) {
            console.log(`${index + 1}. ${metadata.title}`);
            console.log(`   🔗 ${metadata.sourceURL}`);
            console.log(""); // Empty line for spacing
        }
    } catch (error) {
        
    }
});