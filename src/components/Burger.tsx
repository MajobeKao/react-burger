import TopBread from "./TopBread";
import Tomato from "./Tomato";
import Meat from "./Meat";
import Lettuce from "./Lettuce";
import BaseBread from "./BaseBread";

type BurgerProps = {
  tomato: boolean;
  meat: boolean;
  lettuce: boolean;
};

function Burger({ tomato, meat, lettuce }: BurgerProps) {
  return (
    <div className="burger">
      <TopBread />

      {tomato && <Tomato />}
      {meat && <Meat />}
      {lettuce && <Lettuce />}

      <BaseBread />
    </div>
  );
}

export default Burger;