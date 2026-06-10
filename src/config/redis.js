import Redis from "ioredis";

const redis=new Redis({
    host:process.env.REDIS_HOST ||'localhost',
    port:process.env.REDIS_PORT || 6379,
    password:process.env.REDIS_PASSWORD || undefined
})
redis.on('connect',()=>{
    console.log('redis ulandi');
})
redis.on('error',(err)=>{
    console.log(`error is on redis :${err}`);
})

export{
    redis
}