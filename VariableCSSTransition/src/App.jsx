import React, { useState, useRef, useEffect, createRef } from 'react';
import { CSSTransition } from 'react-transition-group';
import './App.scss';

export default function App() {
  // const nodeRef = useRef(null);
  const [node, setNode] = useState({ nodeRef: createRef(null) });
  const [active, setActive] = useState(parseInt(0));
  const [reverse, setReverse] = useState(null);
  const blocks = [{ style: 'blue' }, { style: 'green' }, { style: 'red' }];
  const blockCount = blocks.length - 1;
  function changeTestimonial() {
    setActive(
      reverse
        ? parseInt(active) === 0
          ? blockCount
          : active - 1
        : parseInt(active) === blockCount
          ? 0
          : active + 1,
    );
  }
  return (
    <>
      <section className="Animate-Test">
        <button
          onClick={() => {
            setReverse(true);
            changeTestimonial();
          }}
        >
          Left
        </button>
        <div className="Boxes-Container">
          <div className="Boxes">
            {blocks.map((block, index) => {
              setNode({ nodeRef: createRef() });
              return (
                <CSSTransition
                  classNames={'Test'}
                  timeout={1000}
                  in={active === index}
                  nodeRef={node}
                >
                  <div
                    className={`Animate Slide ${active === index ? 'Active' : 'NotActive'} ${reverse === true ? 'Reverse' : ''}`}
                    style={{ backgroundColor: block.style }}
                    key={index}
                    ref={node}
                  />
                </CSSTransition>
              );
            })}
          </div>
        </div>
        <button
          onClick={() => {
            setReverse(false);
            changeTestimonial();
          }}
        >
          Right
        </button>
      </section>
    </>
  );
}
