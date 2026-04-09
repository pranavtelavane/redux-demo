import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { increment, decrement } from "../features/counter/counterSlice";

function HomePage() {

  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>

      <h1>Redux Counter</h1>

      <button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement
      </button>

      <h2>Count is {count}</h2>

    </div>
  );
}

export default HomePage;