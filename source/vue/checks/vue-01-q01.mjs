// 문항 vue-01-q01 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "main.js": "import { createApp } from 'vue'\nimport App from './App.vue'\n\ncreateApp(App).mount('#app')",
  "App.vue": "<template>\n  <h1>Hello</h1>\n</template>"
}

export default async function (h) {
  document.body.innerHTML = '<div id="app"></div>'
  await h.loadProject(F, 'main.js')
  await h.flush()
  return { host: document.querySelector('#app').innerHTML }
}
