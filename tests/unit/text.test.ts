import { test, expect } from 'vitest';
import { splitLastWord } from '../../src/lib/text';

test('splitLastWord: 마지막 단어만 떼어 낸다', () => {
	expect(splitLastWord('개발할 결심')).toEqual(['개발할 ', '결심']);
	expect(splitLastWord('샘플 스프링 데이터 입문 후기')).toEqual(['샘플 스프링 데이터 입문 ', '후기']);
	expect(splitLastWord('한단어')).toEqual(['', '한단어']);
	expect(splitLastWord('끝에 공백 ')).toEqual(['끝에 ', '공백']);
});
