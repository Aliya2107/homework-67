import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { addNum, checkPin, removeNum } from './pinSlice';

const buttons = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '<', '0', 'E'];

const Pin = () => {
  const dispatch = useDispatch();
  const pin = useSelector((state: RootState) => state.pin.value);
  const status = useSelector((state: RootState) => state.pin.status);

  const onButtonClick = (button: string) => {
    if (button === '<') {
      dispatch(removeNum());
    } else if (button === 'E') {
      dispatch(checkPin());
    } else {
      dispatch(addNum(button));
    }
  };

  return (
    <div className="pin">
      <div className={`display ${status}`}>
        {'*'.repeat(pin.length)}
      </div>

      <div className="keyboard">
        {buttons.map((button) => (
          <button key={button} onClick={() => onButtonClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pin;