import http from 'node:http';
import { Transform } from 'node:stream';

class InverseNumberStream extends Transform {
  _transform(chunk, enconding, callBack) {
    const transformed = Number(chunk.toString()) * -1;

    console.log(transformed);
    callBack(null, Buffer.from(String(transformed)));
  }
}

// req ==> ReadanleStream
// res ==> WritableStream

const server = http.createServer(async (req, res) => {

  const buffers = []

  for await (const chunck of req) {
    buffers.push(chunck)
  }

  const fullStreamContent = Buffer.concat(buffers).toString()

  return res.end(fullStreamContent)
});

server.listen(3334);
