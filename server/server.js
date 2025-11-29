const express = require('express');
const authRoute = require('./router/auth-router');
const contactRoute = require('./router/contact-router');
const serviceRoute = require('./router/service-router');
const adminRouter = require('./router/admin-router');

const connectdb = require("./utils/db");
const errorMiddleware = require('./middleware/errors-middleware');
var cors = require('cors')
const app = express();

const corsOptions = {
  origin: 'http://localhost:5173',
  methods:"GET ,POST, PUT, DELETE, PATCH, HEAD",
  credentials: true
}

app.use(cors(corsOptions));

app.use(express.json());

app.use('/api/auth',authRoute);
app.use('/api/form',contactRoute);
app.use('/api/data',serviceRoute);
app.use('/api/admin',adminRouter);

app.use(errorMiddleware);

const PORT = 5000;

connectdb().then(()=>{
    app.listen(PORT,()=>{
        //console.log(`Welcome Server ${PORT}`);
    })
})




