import "dotenv/config"
const MONDAY_QUERY = `
    query{
  boards(ids:18402237546) {
    items_page{
      items{
        id
        name
        column_values{
          id
          text
        }
      }
    }
  }
}
`; 
//make api request

export const fetchFromMondayApi = async () => {
    //check if token exist if not, error 
    if (!process.env.MONDAY_TOKEN) { 
        throw new Error("Missing MONDAY_TOKEN add it to your .env file"); 

    }
 const response = await fetch ("https://api.monday.com/v2", { 
method: "POST", 
headers: {
    Authorization: process.env.MONDAY_TOKEN,
    "Content-Type": "application/json"
},
body: JSON.stringify({query: MONDAY_QUERY}),
});
//turn the response into a javascript object 
const data = await response.json(); 
return data;
}

fetchFromMondayApi()
.then(data => {
    console.log("yeah i just fetched the data", data); 
//show the full JSON
    console.log(JSON.stringify(data, null, 2));
})
.catch(error => {
    console.error("Error fetching from Monday.com ;(");
    console.error("Reason:", error.message);

    process.exit(1); //exit with error code
});
