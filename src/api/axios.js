 import axios from "axios"
 const api = axios.create({
    baseUrl : 'http://localhost/expenses-tracker-api/api/',
    headers : {
        'Content-Type': 'application/json'
    }
})

export default api