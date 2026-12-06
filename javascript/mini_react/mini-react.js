function createElement(type, props, ...children)
{
    return {
        type: type,
        props: {
            ...props,
            children: children
        }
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

const tree = createElement('div', { id: 'box' }, 'hello', createElement('b', null, 'world'), 42);
console.log(JSON.stringify(tree, null, 2));