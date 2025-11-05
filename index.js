const { default: axios } = require('axios')
const express = require('express')
const { addNumbers, getEmployee, getEmployeeById, getQueryEmployees } = require('./services/sqlsample')
const PORT = process.env.PORT || 9002
const app = express()

app.use(express.json())

app.get(`/api/GetInfo`, async (req, res) => {
    const addNum = addNumbers(1, 3);
    const employee = await getEmployee();
    const empbyid = await getEmployeeById();
    const queryempdata = await getQueryEmployees();
    res.json({ 
        message: "This is for testing purpose only, ignore for further process.",
        num: addNum,
        empdetails: employee,
        empusingid: empbyid,
        querydata: queryempdata
     })
})

app.get(`/api/GetToDo`, async(req, res) => {
    try {
        const response = await axios.get(`https://68e8f2bcf2707e6128cce866.mockapi.io/api/v1/todo`)
        if(response) {
            res.json(response.data)
        }
    } catch(error){
        console.log(error)
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})