function Square({ value, index, onSelect }) {
  return (
    <div>
        <button onClick={() => onSelect(index)}>
            현재값: {value}
        </button>
    </div>
  );
}

export default Square;