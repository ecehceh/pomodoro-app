import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 50,          
  duration: '30s',  
};

export default function () {
  const res = http.get('http://host.docker.internal:30080');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'protocol is HTTP/1.1': (r) => r.proto === 'HTTP/1.1',
  });

  sleep(1);
}
