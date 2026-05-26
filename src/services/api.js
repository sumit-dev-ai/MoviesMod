import axios from 'axios';



const api= axios.create({

    baseURL:"https://www.omdbapi.com/",
    timeout:20000,
    params:{
        apikey:"cdff72b2"
    },
    headers:{ 
        "Content-Type": "application/json"
    }
    
})

export default api;