import http from 'k6/http';
import { sleep, check } from 'k6';
export const options = {
  vus: 500,         
  duration: '45s',
  thresholds: {
    http_req_duration: ['p(95)<2000'], 
    http_req_failed: ['rate<0.05'],    
  },
};

export default function () {
  const url = 'http://host.docker.internal:30080/api/sessions';
  
  const payload = JSON.stringify({
    type: 'pomodoro',
    duration: 1500,
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}