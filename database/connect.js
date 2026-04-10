const mongoose =require('mongoose');

async function main()
{
    await mongoose.connect('mongodb+srv://sksarukali:KRet1aKFEBLDDiwU@cluster0.i4aiegf.mongodb.net/storedoor');
}
main().then(
    ()=>{
        console.log("database connection is done!");
    }
).catch(
    
        (err)=>{console.log(err)}
    
)
module.exports=mongoose;