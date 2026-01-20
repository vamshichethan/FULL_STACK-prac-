
async function api(){

        try{
            const response=await fetch('https://jsonplaceholder.typicode.com/comments',{ 
                method : 'POST',
                body : JSON.stringify({
                    id:'21'
                })
            }) 
            if(response.ok){
                const data=await response.json()
                console.log(data)
            }
        }catch(err){
            console.log(err)
        }finally{
            console.log("executed")
        }
    
}

api()