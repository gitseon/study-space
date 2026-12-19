## question: vue-sample-q01
### solution
`ref`의 값은 클릭마다 1씩 커지고 템플릿은 갱신된 값을 보여 준다. 두 번 누르면 2다.
### choice-explanation: a
초기값이며 클릭 뒤에는 바뀐다.
### choice-explanation: b
클릭 두 번으로 값이 2가 되고 화면에 반영된다.
### choice-explanation: c
한 번 눌렀을 때의 값이다.
### choice-explanation: d
`{{ count }}`는 값을 그대로 출력한다.

## question: vue-sample-q02
### solution
`v-on:click`은 `@click`으로 줄여 쓴다.

## question: vue-sample-q03
### solution
자식은 `emit`으로 요청만 보내고 값의 변경은 부모가 맡는다. 바뀐 값은 props로 다시 내려온다.
