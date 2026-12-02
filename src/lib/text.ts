/** 마지막 단어 앞부분(끝 공백 포함)과 마지막 단어로 나눈다. 형광펜을 마지막 단어에만 칠할 때 쓴다. */
export function splitLastWord(text: string): [head: string, last: string] {
	const cut = text.trimEnd().lastIndexOf(' ') + 1;
	return [text.slice(0, cut), text.slice(cut).trimEnd()];
}
