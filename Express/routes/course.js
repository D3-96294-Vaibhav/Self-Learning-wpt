const express = require('express');
const pool = require('../db/pool');
const result = require('../utils/result');
const router = express.Router();

router.get('/', async (req, res) =>{
    const sql = `SELECT * FROM courses`;
    try{
        const data = await pool.query(sql);
        const [students] = data;
        res.send(result.createResult(students));
    } catch(err){
        console.log(err);
        res.send(result.createResult(null, err));
        
    }
});


router.post('/', async (req, res) => {
    const {id, name} = req.body;
    const sql = `INSERT INTO courses VALUES(?,?)`;
    try{
        const data = await pool.query(sql, [id, name]);
        const [sqlMessage] = data;
        res.send(result.createResult(sqlMessage));
    } catch(err){
        console.log(err);
        res.send(result.createResult(null, err));
    }
});


router.put('/', async (req, res) => {

    const {id, name} = req.body;
    const sql = `UPDATE courses SET name = ? WHERE id = ?`;
    try{
        const data = await pool.query(sql, [name, id]);
        res.send(result.createResult(data[0]));
    }catch(err) {
        console.log(err);
        res.send(result.createResult(null, err));
        
    }
})


router.delete('/:id', async (req, res) => {
    const id = req.params.id;
    const sql = `DELETE FROM courses WHERE id = ?`;

    try{
        const data = await pool.query(sql, [id]);
        res.send(result.createResult(data[0]));
    } catch(err){
        console.log(err);
        res.send(result.createResult(null, err));
        
    }
});



module.exports = router;