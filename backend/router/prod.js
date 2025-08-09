const express = require('express');
const router = express.Router();


router.get('/addr/:state/:city', (req, res) => {
    console.log(req.params.state, req.params.city);
    res.send("get address");
});


router.get('/key/:ValidityState([0-9]{4})', (req, res) => {
    console.log(req.params.ValidityState);
    res.send("got the key");
});

module.exports = router;
