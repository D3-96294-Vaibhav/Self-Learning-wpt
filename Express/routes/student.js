const express = require('express');
const pool = require('../db/pool');
const result = require('../utils/result');
const router = express.Router();

router.get('/student', async (req, res) =>{
    const sql = `SELECT * FROM students`;
    try{
        const data = await pool.query(sql);
        const [students] = data;
        res.send(result.createResult(students));
    } catch(err){
        console.log(err);
        res.send(result.createResult(null, err));
        
    }
});


router.post('/student', async (req, res) => {
    const {roll, name, marks, course_id} = req.body;
    const sql = `INSERT INTO students VALUES(?,?,?,?)`;
    try{
        const data = await pool.query(sql, [roll, name, marks , course_id]);
        const [sqlMessage] = data;
        res.send(result.createResult(sqlMessage));
    } catch(err){
        console.log(err);
        res.send(result.createResult(null, err));
    }
});


router.put('/student', async (req, res) => {

    const {roll, name, marks} = req.body;
    const sql = `UPDATE students SET name = ?, marks = ? WHERE roll = ?`;
    try{
        const data = await pool.query(sql, [name, marks, roll]);
        res.send(result.createResult(data[0]));
    }catch(err) {
        console.log(err);
        res.send(result.createResult(null, err));
        
    }
})


router.delete('/student/:roll', async (req, res) => {
    const id = req.params.roll;
    const sql = `DELETE FROM students WHERE roll = ?`;

    try{
        const data = await pool.query(sql, [id]);
        res.send(result.createResult(data[0]));
    } catch(err){
        console.log(err);
        res.send(result.createResult(null, err));
        
    }
});

module.exports = router;
