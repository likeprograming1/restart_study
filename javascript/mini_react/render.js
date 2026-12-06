function createElement(type, props, ...children) {
  return {
    type: type,
    props: {
      ...props,
      children: children.map(child =>
        typeof child === 'object' ? child : createTextElement(child)
      ),
    },
  };
}

function createTextElement(text) {
  return {
    type: 'TEXT_ELEMENT',
    props: {
      nodeValue: text,
      children: [],
    },
  };
}

function render(node, container) {
  const dom =
    node.type === 'TEXT_ELEMENT'
      ? document.createTextNode(node.props.nodeValue)
      : document.createElement(node.type);

  Object.keys(node.props)
    .filter(key => key !== 'children')
    .forEach(key => {
      if (key.startsWith('on'))
      {
        const eventName = key.slice(2).toLowerCase();
        dom.addEventListener(eventName, node.props[key]);
      }
      else
        dom[key] = node.props[key];
    });

  node.props.children.forEach(child => render(child, dom));
  container.appendChild(dom);
}

const root = document.getElementById('root');

let hooks = [];      // 사물함
let hookIndex = 0;   // 지금 몇 번째 useState인지
let renderScheduled = false;   // 이미 예약했는지 표시
let effects = [];   // 이번 렌더링이 끝나면 실행할 함수들

function useState(initialValue) {
  const i = hookIndex;            // 이 useState의 칸 번호

  if (hooks[i] === undefined) {
    hooks[i] = initialValue;            // ① 처음이면 초기값
  }

  function setState(newValue) {
    hooks[i] =
      typeof newValue === 'function'
        ? newValue(hooks[i])
        : newValue;
    scheduleRender();
  }
  hookIndex++;                // ③ 다음 useState는 다음 칸을 쓰도록
  return [hooks[i], setState];
}

function scheduleRender() {
  if (renderScheduled) return;      // 이미 예약되어 있으면 또 예약하지 않음
  renderScheduled = true;         // ① 예약했다고 표시

  queueMicrotask(() => {
    renderScheduled = false;       // ② 다음 렌더링을 위해 표시 풀기
    rerender();                         // ③ 실제로 그리기
  });
}

function useEffect(callback, deps) {
  const i = hookIndex;
  const prev = hooks[i];   // 지난번에 저장한 { deps, cleanup } (처음이면 undefined)

  const changed =
    prev === undefined ||
    deps.some((d, k) => d !== prev.deps[k]);   // deps는 이제 prev.deps에 있음

  if (changed) {
    effects.push(() => {
      if (prev && prev.cleanup) {
        prev.cleanup();                          // ① 지난번 정리 함수 실행
      }
      const cleanup = callback();            // ② 새 effect를 실행하고, 돌려준 정리 함수 받기
      hooks[i] = { deps, cleanup };      // 다음 비교를 위해 저장
    });
  }

  hookIndex++;
}

function rerender() {
  console.log('렌더링!');
  hookIndex = 0;
  root.innerHTML = '';
  render(Counter(), root);

  effects.forEach(fn => fn());    // ② 모아 둔 함수를 하나씩 실행
  effects = [];                     // 다음 렌더링을 위해 비우기
}

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("이름");

  useEffect(() => {
    const id = setInterval(() => console.log('째깍, count =', count), 1000);
    () => clearInterval(id);
  }, [count]);

  return createElement('div', null,
    createElement('p', null, `count: ${count}`),
    createElement('p', null, `name: ${name}`),
    createElement('button', {
      onClick: () => {
        setCount(prev => prev + 1);
        setName(prev => prev === '진한' ? '승진' : '진한');
      }
    }, '+3')
  );
}

rerender();  