const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>{
  res.json({message:'CyberJobs Backend Running'});
});

app.get('/api/jobs', (req,res)=>{
  res.json([
    {
      title:'Frontend Developer',
      company:'CyberTech',
      salary:'12 LPA'
    },
    {
      title:'Backend Developer',
      company:'SecureSoft',
      salary:'15 LPA'
    }
  ]);
});

const PORT = 5000;

app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`);
});
