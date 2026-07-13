import { useState, useMemo } from 'react';
import { CSSTransition } from 'react-transition-group';
import './App.scss';

const timeOut = 1000;

export default function App({
  blocks = [
    { style: 'red', header: 'Red', content: 'This is a Red block' },
    {
      style: 'green',
      header: 'Green',
      content:
        'This is a Green block \n with extra content\n and some more \nand more\nand more\nand more',
    },
    { style: 'blue', header: 'Blue', content: 'This is a Blue block' },
    {
      style: 'yellow',
      header: 'Yellow',
      content:
        'This is a Yellow block \n with extra content \n and some more \nand more\nand more\nand more\nand more\nand more\nand more',
    },
  ],
}) {
  const blockCount = blocks.length - 1;
  const refs = useMemo(() => blocks.map(() => ({ current: null })), [blocks]);
  const [reverse, setReverse] = useState(null);
  const [active, setActive] = useState(0);
  function changeItem(reverse) {
    setActive(
      reverse
        ? parseInt(active) === 0
          ? blockCount
          : active - 1
        : parseInt(active) === blockCount
          ? 0
          : active + 1,
    );
    setReverse(reverse);
  }

  return (
    <section>
      <button
        onClick={() => {
          changeItem(true);
        }}
      >
        Left
      </button>
      <div className="Items">
        {blocks.map((block, index) => {
          return (
            <CSSTransition
              classNames={'Item'}
              timeout={timeOut}
              in={active === index}
              nodeRef={refs[index]}
              key={index}
              unmountOnExit={true}
            >
              <div
                className={`Animate ${reverse ? 'Reverse' : ''}`}
                style={{ backgroundColor: block.style }}
                ref={refs[index]}
              >
                <div className="Content">
                  <p>{block.content}</p>
                  <h3>{block.header}</h3>
                  <button>
                    <h4>Read more about {block.header}</h4>
                  </button>
                </div>
              </div>
            </CSSTransition>
          );
        })}
      </div>
      <button
        onClick={() => {
          changeItem();
        }}
      >
        Right
      </button>
    </section>
  );
}
