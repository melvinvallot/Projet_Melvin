type CounterButtonProps = {
  value: number;
  getChangeFunction: (value: number) => () => void;
};

export const CounterButton = ({
  value,
  getChangeFunction,
}: CounterButtonProps) => (
  <button onClick={getChangeFunction(value)}>{value}</button>
);
