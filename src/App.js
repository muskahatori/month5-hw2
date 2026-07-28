import Num from './num';
import Btn from './btn';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const Plus = () => {
    if (count < 15) {
      setCount((prevCount) => prevCount + 1);
    } else {
      alert('Слишком хороший результат чел, но максимум 🥲🥲🥲 15');
    }
  };

  const Plus5 = () => {
    if (count === 15) {
      alert('Слишком хороший результат чел, но максимум 🥲🥲🥲 15');
    } else if (count + 5 > 15) {
      setCount(15); 
    } else {
      setCount((prevCount) => prevCount + 5);
    }
  };

  const Minus = () => {
    if (count > 0) {
      setCount((prevCount) => prevCount - 1);
    } else {
      alert('Не может быть меньше 0, старайся лучше чел');
    }
  };

  const Minus5 = () => {
    if (count === 0) {
      alert('Не может быть меньше 0, старайся лучше чел');
    } else if (count - 5 < 0) {
      setCount(0); 
    } else {
      setCount((prevCount) => prevCount - 5);
    }
  };

  const Reset = () => {
    setCount(0);
  };

  return (
    <div style={{
      textAlign: 'center'
    }}>
      <Num count={count} />
      <Btn
        onPlus={Plus}
        onPlus5={Plus5}
        onMinus={Minus}
        onMinus5={Minus5}
        onReset={Reset}
      />
    </div>
  );
}

export default App;