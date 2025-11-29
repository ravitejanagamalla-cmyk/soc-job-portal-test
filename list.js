
import fs from 'fs';
import path from 'path';

export default function handler(req,res){
 const file = path.join(process.cwd(),'data','jobs.json');
 const jobs = JSON.parse(fs.readFileSync(file,'utf8'));
 res.json(jobs);
}
