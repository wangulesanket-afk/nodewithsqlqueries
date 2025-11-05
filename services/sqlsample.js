const fs = require('fs');
const path = require('path');
const { poolPromise, sql } = require('./db');

module.exports = {
    name: "sqldemo",
    addNumbers: (a, b) => {
        return a + b;
    },
    getEmployee: async () => {
        try {
        const pool = await poolPromise;
        const result = await pool.request()
            .query('SELECT * FROM employee');  // direct SQL query
         return result.recordset;
    } catch (err) {
        console.error('SQL error', err);
    }
},
getEmployeeById: async() => {
     try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('EmpId', sql.Int, 1) // input parameters
            .execute('GetEmployeeById');          // stored procedure name
        return result.recordset;
    } catch (err) {
        console.error('SQL error', err);
    }
},
getQueryEmployees: async() => {
  try {
    const pool = await poolPromise;
    const query = fs.readFileSync(
      path.join(__dirname, '../services/sql/getEmployee.sql'),
      'utf8'
    );

    const result = await pool.request()
    .input('empid', sql.Int, 9)
    .query(query);
    console.log(' Employee data fetched successfully');
    return result.recordset;
  } catch (err) {
    console.error(' SQL error', err);
    throw err;
  }
}

}

//  sql/getEmployee.sql

// Example SQL query file:

// SELECT TOP 10 EmployeeID, FirstName, LastName, Department
// FROM Employees
// ORDER BY EmployeeID DESC;


// (You can also use stored procedures instead of direct queries.)

//  services/employeeService.js

// This reads your SQL file dynamically and executes it using mssql.

// const fs = require('fs');
// const path = require('path');
// const { sql, poolPromise } = require('../config/dbConfig');

// async function getEmployees() {
//   try {
//     const pool = await poolPromise;
//     const query = fs.readFileSync(
//       path.join(__dirname, '../sql/getEmployee.sql'),
//       'utf8'
//     );

//     const result = await pool.request().query(query);
//     console.log('Employee data fetched successfully');
//     return result.recordset;
//   } catch (err) {
//     console.error(' SQL error', err);
//     throw err;
//   }
// }

// module.exports = { getEmployees };

// const { poolPromise, sql } = require('./db');

// async function updateUserTransaction(userId, newName) {
//     const pool = await poolPromise;
//     const transaction = new sql.Transaction(pool);

//     try {
//         await transaction.begin();

//         const request = new sql.Request(transaction);
//         await request
//             .input('UserId', sql.Int, userId)
//             .input('UserName', sql.VarChar(50), newName)
//             .query('UPDATE Users SET Name = @UserName WHERE Id = @UserId');

//         await transaction.commit();
//         console.log('Transaction committed.');
//     } catch (err) {
//         await transaction.rollback();
//         console.error('Transaction rolled back.', err);
//     }
// }

// updateUserTransaction(1, 'Sanket');