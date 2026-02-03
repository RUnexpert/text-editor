// import { useEffect, useRef, useState } from 'react';
// import './index.css';
// import Button from '../Button/Button';

// export default function Editor() {
//   const editorRef = useRef(null);

//   const [history, setHistory] = useState([]);
//   const [historyIndex, setHistoryIndex] = useState(-1);

//   const saveHistory = () => {
//     const editor = editorRef.current;
//     if (!editor) return;

//     const content = editor.innerHTML;

//     setHistory((prev) => {
//       const newHistory =
//         historyIndex < prev.length - 1 ? prev.slice(0, historyIndex + 1) : prev;

//       return [...newHistory, content];
//     });

//     setHistoryIndex((i) => i + 1);
//   };

//   const updateEditorContent = (content) => {
//     if (editorRef.current) {
//       editorRef.current.innerHTML = content;
//     }
//   };

//   const undo = () => {
//     if (historyIndex > 0) {
//       const newIndex = historyIndex - 1;
//       setHistoryIndex(newIndex);
//       updateEditorContent(history[newIndex]);
//     }
//   };

//   const redo = () => {
//     if (historyIndex < history.length - 1) {
//       const newIndex = historyIndex + 1;
//       setHistoryIndex(newIndex);
//       updateEditorContent(history[newIndex]);
//     }
//   };

//   const getRange = () => {
//     const selection = window.getSelection();
//     return selection && selection.rangeCount > 0
//       ? selection.getRangeAt(0)
//       : null;
//   };

//   const findParentBlock = (node) => {
//     while (node && node.nodeType !== Node.ELEMENT_NODE) {
//       node = node.parentNode;
//     }
//     return node && node.tagName !== 'DIV' ? node : null;
//   };

//   const replaceTag = (node, newTag) => {
//     const newNode = document.createElement(newTag);
//     newNode.innerHTML = node.innerHTML;
//     node.parentNode.replaceChild(newNode, node);
//   };

//   const toggleBlock = (tag) => {
//     const range = getRange();
//     const editor = editorRef.current;

//     if (!range || !editor.contains(range.startContainer)) {
//       const el = document.createElement(tag);
//       el.textContent = 'Новый блок';
//       editor.appendChild(el);
//       saveHistory();
//       return;
//     }

//     const parentBlock = findParentBlock(range.startContainer);

//     if (parentBlock) {
//       if (parentBlock.tagName.toLowerCase() !== tag) {
//         replaceTag(parentBlock, tag);
//         saveHistory();
//       }
//     } else {
//       const el = document.createElement(tag);
//       range.surroundContents(el);
//       saveHistory();
//     }
//   };

//   const setHeading = () => toggleBlock('h2');
//   const setParagraph = () => toggleBlock('p');

//   const insertImage = () => {
//     const url = prompt('Введите URL изображения:');
//     if (!url) return;

//     const img = document.createElement('img');
//     img.src = url;
//     img.alt = 'Вставленное изображение';

//     const range = getRange();
//     const editor = editorRef.current;

//     if (range && editor.contains(range.startContainer)) {
//       range.collapse(false);
//       range.insertNode(img);
//     } else {
//       editor.appendChild(img);
//     }

//     saveHistory();
//   };

//   const copyHTML = () => {
//     const editor = editorRef.current;
//     if (!editor) return;

//     navigator.clipboard.writeText(editor.innerHTML).then(
//       () => alert('HTML скопирован в буфер обмена!'),
//       () => alert('Ошибка копирования'),
//     );
//   };

//   useEffect(() => {
//     saveHistory();
//   }, []);

//   return (
//     <div>
//       <div className="toolbar">
//         <Button onClick={undo} title="Назад">
//           ↶
//         </Button>
//         <Button onClick={redo} title="Вперёд">
//           ↷
//         </Button>
//         <Button onClick={setHeading} title="Заголовок">
//           H2
//         </Button>
//         <Button onClick={setParagraph} title="Абзац">
//           P
//         </Button>
//         <Button onClick={insertImage} title="Картинка">
//           IMG
//         </Button>
//         <Button onClick={copyHTML}>Скопировать HTML</Button>
//       </div>

//       <div
//         ref={editorRef}
//         className="editor"
//         contentEditable
//         onInput={saveHistory}
//         suppressContentEditableWarning
//       >
//         <p>Тестовый текст редактора…</p>
//       </div>
//     </div>
//   );
// }

import React, { useRef, useState, useEffect } from 'react';
import './index.css';
import Button from '../Button/Button';

const Editor = () => {
  const editorRef = useRef(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const UndoIcon = () => (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
      <path
        d="M18.6358 19.5824C18.3582 19.86 17.9929 20 17.6299 20C17.2645 20 16.8992 19.86 16.6216 19.5824C16.0664 19.0249 16.0664 18.1257 16.6216 17.5682C19.7604 14.4294 19.7604 9.32384 16.6216 6.18505C13.4852 3.04864 8.37722 3.04864 5.24081 6.18505L4.72598 6.69988H8.12337C8.90866 6.69988 9.54686 7.33808 9.54686 8.12337C9.54686 8.91103 8.90866 9.54686 8.12337 9.54686H1.42349C0.638197 9.54686 0 8.91103 0 8.12337V1.42349C0 0.638197 0.638197 0 1.42349 0C2.20878 0 2.84697 0.638197 2.84697 1.42349V4.55279L3.22657 4.17319C7.47568 -0.0759193 14.3867 -0.0759193 18.6358 4.17319C22.8849 8.4223 22.8849 15.3333 18.6358 19.5824Z"
        fill="#639EFF"
      />
    </svg>
  );

  const RedoIcon = () => (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
      <path
        d="M3.18684 19.5824C3.46442 19.86 3.82978 20 4.19277 20C4.55813 20 4.92349 19.86 5.20107 19.5824C5.75624 19.0249 5.75624 18.1257 5.20107 17.5682C2.06229 14.4294 2.06229 9.32384 5.20107 6.18505C8.33749 3.04864 13.4454 3.04864 16.5819 6.18505L17.0967 6.69988H13.6993C12.914 6.69988 12.2758 7.33808 12.2758 8.12337C12.2758 8.91103 12.914 9.54686 13.6993 9.54686H20.3992C21.1845 9.54686 21.8227 8.91103 21.8227 8.12337V1.42349C21.8227 0.638197 21.1845 0 20.3992 0C19.6139 0 18.9757 0.638197 18.9757 1.42349V4.55279L18.5961 4.17319C14.347 -0.0759193 7.43595 -0.0759193 3.18684 4.17319C-1.06227 8.4223 -1.06227 15.3333 3.18684 19.5824Z"
        fill="#639EFF"
      />
    </svg>
  );

  const HeadingIcon = () => (
    <svg width="20" height="23" viewBox="0 0 20 23" fill="none">
      <path
        d="M20 1.5V4.0075C20 4.8375 19.3317 5.5075 18.5037 5.5075C17.6783 5.5075 17.0075 4.8375 17.0075 4.0075V3H11.4963V20H12.8454C13.6733 20 14.3416 20.6725 14.3416 21.5C14.3416 22.3275 13.6733 23 12.8454 23H7.15461C6.32668 23 5.65835 22.3275 5.65835 21.5C5.65835 20.6725 6.32668 20 7.15461 20H8.50374V3H2.99252V4.0075C2.99252 4.8375 2.3217 5.5075 1.49626 5.5075C0.668329 5.5075 0 4.8375 0 4.0075V1.5C0 0.6725 0.668329 0 1.49626 0H18.5037C19.3317 0 20 0.6725 20 1.5Z"
        fill="#639EFF"
      />
    </svg>
  );

  const ParagraphIcon = () => (
    <>
      <svg width="13" height="14" viewBox="0 0 13 14" fill="none">
        <path
          d="M12.4876 1.74158V3.06038C12.4876 3.98719 11.7344 4.74039 10.8076 4.74039C10.004 4.74039 9.332 4.17479 9.1668 3.42159H8.0048V10.5868C8.8476 10.6792 9.5056 11.3932 9.5056 12.2584C9.5056 13.188 8.7524 13.9384 7.8256 13.9384H4.824C3.89439 13.9384 3.14399 13.188 3.14399 12.2584C3.14399 11.3932 3.7992 10.6792 4.64479 10.5868V3.42159H3.48C3.3148 4.17479 2.6428 4.74039 1.8392 4.74039C0.912395 4.74039 0.159195 3.98719 0.159195 3.06038V1.74158C0.159195 0.811985 0.912395 0.0615845 1.8392 0.0615845H10.8076C11.7344 0.0615845 12.4876 0.811985 12.4876 1.74158Z"
          fill="#639EFF"
        />
      </svg>
      <svg width="13" height="14" viewBox="0 0 13 14" fill="none">
        <path
          d="M12.4876 1.74158V3.06038C12.4876 3.98719 11.7344 4.74039 10.8076 4.74039C10.004 4.74039 9.332 4.17479 9.1668 3.42159H8.0048V10.5868C8.8476 10.6792 9.5056 11.3932 9.5056 12.2584C9.5056 13.188 8.7524 13.9384 7.8256 13.9384H4.824C3.89439 13.9384 3.14399 13.188 3.14399 12.2584C3.14399 11.3932 3.7992 10.6792 4.64479 10.5868V3.42159H3.48C3.3148 4.17479 2.6428 4.74039 1.8392 4.74039C0.912395 4.74039 0.159195 3.98719 0.159195 3.06038V1.74158C0.159195 0.811985 0.912395 0.0615845 1.8392 0.0615845H10.8076C11.7344 0.0615845 12.4876 0.811985 12.4876 1.74158Z"
          fill="#639EFF"
        />
      </svg>
    </>
  );

  const ImageIcon = () => (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
      <path
        d="M20.5652 0.0784912H1.43478C0.643261 0.0784912 0 0.721752 0 1.51327V18.4868C0 19.2783 0.643261 19.9215 1.43478 19.9215H20.5652C21.3567 19.9215 22 19.2783 22 18.4868V1.51327C22 0.721752 21.3567 0.0784912 20.5652 0.0784912ZM19.1304 17.052H2.86957V16.3274L5.94956 13.2474L7.38674 14.6822C7.9463 15.2441 8.855 15.2441 9.41457 14.6846L15.0843 9.0148L19.1304 13.0609V17.052ZM19.1304 9.00523L16.0983 5.97067C15.5363 5.4111 14.63 5.4111 14.068 5.97067L8.40065 11.6404L6.96348 10.2033C6.40391 9.64371 5.49522 9.64371 4.93565 10.2033L2.86957 12.2694V2.94806H19.1304V9.00523Z"
        fill="#639EFF"
      />
    </svg>
  );

  useEffect(() => {
    saveHistory();
  }, []);

  const saveHistory = () => {
    const editor = editorRef.current;
    if (editor) {
      const content = editor.innerHTML;
      if (historyIndex < history.length - 1) {
        setHistory((prev) => prev.slice(0, historyIndex + 1));
      }
      setHistory((prev) => [...prev, content]);
      setHistoryIndex((prev) => prev + 1);
    }
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex((prev) => prev - 1);
      updateEditorContent(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((prev) => prev + 1);
      updateEditorContent(history[historyIndex + 1]);
    }
  };

  const updateEditorContent = (content) => {
    const editor = editorRef.current;
    if (editor) {
      editor.innerHTML = content;
    }
  };

  const getRange = () => {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      return selection.getRangeAt(0);
    }
    return null;
  };

  const setHeading = () => {
    toggleBlock('h2');
  };

  const setParagraph = () => {
    toggleBlock('p');
  };

  const toggleBlock = (tag) => {
    const range = getRange();
    if (!range) {
      const newElement = document.createElement(tag);
      newElement.textContent = 'Новый блок';
      editorRef.current.appendChild(newElement);
      saveHistory();
      return;
    }

    const parentBlock = findParentBlock(range.startContainer);
    if (parentBlock && parentBlock.tagName.toLowerCase() !== 'div') {
      if (parentBlock.tagName.toLowerCase() !== tag) {
        replaceTag(parentBlock, tag);
        saveHistory();
      }
    } else {
      const newElement = document.createElement(tag);
      range.surroundContents(newElement);
      saveHistory();
    }
  };

  const findParentBlock = (node) => {
    while (node && node.nodeType !== Node.ELEMENT_NODE) {
      node = node.parentNode;
    }
    return node && node.tagName !== 'DIV' ? node : null;
  };

  const replaceTag = (node, newTag) => {
    const newNode = document.createElement(newTag);
    newNode.innerHTML = node.innerHTML;
    node.parentNode.replaceChild(newNode, node);
  };

  const insertImage = () => {
    const url = prompt('Введите URL изображения:');
    if (url) {
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'Вставленное изображение';

      const range = getRange();
      const editor = editorRef.current;

      if (range && editor.contains(range.startContainer)) {
        range.collapse(false);
        range.insertNode(img);
      } else {
        editor.appendChild(img);
      }

      saveHistory();
    }
  };

  const copyHTML = () => {
    const editor = editorRef.current;
    if (editor) {
      const content = editor.innerHTML;
      navigator.clipboard.writeText(content).then(
        () => alert('HTML скопирован в буфер обмена!'),
        () => alert('Не удалось скопировать HTML.'),
      );
    }
  };

  return (
    <div>
      <div className="toolbar">
        <Button onClick={undo} title="Назад">
          <UndoIcon />
        </Button>
        <Button onClick={redo} title="Вперед">
          <RedoIcon />
        </Button>
        <Button onClick={setHeading} title="Заголовок">
          <HeadingIcon />
        </Button>
        <Button onClick={setParagraph} title="Абзац">
          <ParagraphIcon />
        </Button>
        <Button onClick={insertImage} title="Вставить картинку">
          <ImageIcon />
        </Button>
        <Button onClick={copyHTML} title="Скопировать HTML">
          Скопировать HTML
        </Button>
      </div>
      <div
        className="editor"
        ref={editorRef}
        contentEditable={true}
        suppressContentEditableWarning={true}
        onInput={saveHistory}
      >
        <p>
          Таким образом консультация с широким активом представляет собой
          интересный эксперимент проверки позиций, занимаемых участниками в
          отношении поставленных задач. С другой стороны постоянное
          информационно-пропагандистское обеспечение нашей деятельности
          представляет собой интересный эксперимент проверки форм развития.
          Идейные соображения высшего порядка, а также укрепление и развитие
          структуры влечет за собой процесс внедрения и модернизации
          соответствующий условий активизации. Задача организации, в особенности
          же реализация намеченных плановых заданий играет важную роль в
          формировании дальнейших направлений развития. Повседневная практика
          показывает, что постоянное информационно-пропагандистское обеспечение
          нашей деятельности играет важную роль в формировании существенных
          финансовых и административных условий.
        </p>
        <h2>Смотрите какие бибизянки</h2>
        <img
          src="https://naked-science.ru/wp-content/uploads/2018/04/field_image_21_0.jpg"
          alt="Бибизяны"
        />
        <p>
          Таким образом консультация с широким активом представляет собой
          интересный эксперимент проверки позиций, занимаемых участниками в
          отношении поставленных задач. С другой стороны постоянное
          информационно-пропагандистское обеспечение нашей деятельности
          представляет собой инйцу шо шщйоц ущойц ущошцщйуо йцщуо йщцоу щйоу
          шщйцош ущйтересный эксперимент проверки форм развития. Идейные
          соображения высшего порядка, а также укрепление и развитие структуры
          влечет за собой процесс внедрения и модернизации соответствующий
          условий активизации. Задача организации, в особенности же реализация
          намеченных плановых заданий играет важную роль в формировании
          дальнейших направлений развития. Повседневная практика показывает, что
          постоянное информационно-пропагандистское обеспечение нашей
          деятельности играет важную роль в формировании существенных финансовых
          и административных условий. Товарищи! новая модель организационной
          деятельности требуют от нас анализа направлений прогрессивного
          развития. Задача организации, в особенности же постоянный
          количественный рост и сфера нашей активности требуют от нас анализа
          позиций, занимаемых участниками в отношении поставленных задач. Задача
          организации, в особенности же реализация намеченных плановых заданий
          требуют от нас анализа системы обучения кадров, соответствует насущным
          потребностям.
        </p>
      </div>
    </div>
  );
};

export default Editor;
