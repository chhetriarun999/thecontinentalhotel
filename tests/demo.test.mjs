import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validDemoLogin,validDemoPayment} from '../assets/js/demo.mjs';
test('public login fixture succeeds; incorrect input fails',()=>{
  assert.equal(validDemoLogin('guest','Continental123'),true);
  assert.equal(validDemoLogin('guest','wrong'),false);
  assert.equal(validDemoLogin('someone','Continental123'),false);
});
test('only intentionally invalid payment fixture accepted',()=>{
  assert.equal(validDemoPayment('Demo Guest','0000 0000 0000 0000','12/30','000'),true);
  assert.equal(validDemoPayment('Demo Guest','1111 1111 1111 1111','12/30','000'),false);
  assert.equal(validDemoPayment('Demo Guest','0000000000000000','12/30','999'),false);
});
