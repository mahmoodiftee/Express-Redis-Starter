const { createClient } = require('redis');
require('dotenv').config();

const client = createClient({
    url: process.env.REDIS_URL
});

client.on('error', (err) => console.error('❌ Redis Error:', err));

client.connect()
    .then(() => {
        console.log('✅ Redis Connected Successfully!');
        return client.set('test', 'Hello Redis!');
    })
    .then(() => client.get('test'))
    .then((value) => {
        console.log('✅ Retrieved from Redis:', value);
        return client.disconnect();
    })
    .catch(err => console.error('❌ Redis Connection Error:', err));