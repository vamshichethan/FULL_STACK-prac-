import path from 'node:path'
import fs from 'node:fs/promises'

const __dirname=import.meta.dirname

export async function getdata(){
    const pathhelp=path.join(__dirname,'data','data.json')
    const content=await fs.readFile(pathhelp,'utf8')
    const parsedcontent = JSON.parse(content)
    return parsedcontent
}
