import { md5 } from './encrypt-utils';

// 使用 describe 对一组相关的测试进行分组
describe('encrypt-utils', () => {

  // 使用 test 或 it 定义一个测试用例
  test('md5 function should correctly compute the hash', () => {
    const input = 'hello world';
    const expectedHash = '5eb63bbbe01eeed093cb22bb8f5acdc3';

    // expect 是断言的入口，.toBe() 是一个匹配器
    expect(md5(input)).toBe(expectedHash);
  });

  test('md5 function should produce the same hash for the same input', () => {
    const input = 'some_random_string_123';
    expect(md5(input)).toBe(md5(input));
  });

  test('md5 function should return a string of 32 characters', () => {
    const input = 'any string';
    expect(md5(input)).toHaveLength(32);
  });
});