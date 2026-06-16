// @lat: [[components#ListGroup]]
// @lat: [[state#Local state patterns]]
// @lat: [[state#Callback pattern]]
// @lat: [[styling#Component class usage]]
//import type { MouseEvent } from "react";

import { useState } from "react";

interface Props {
    items: string[];
    heading: string;
    onSelectItem?: (item: string) => void;
}

function ListGroup({items, heading, onSelectItem}: Props) {
  //let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const [selectedIndex, setSelectedIndex] = useState(-1);

  //event handler
  //const handleClick = (e: MouseEvent<HTMLLIElement>) => console.log(e);

  return (
    <>
      <h1>{heading}</h1>
      { items.length === 0 && <p>No item found.</p> }
      <ul className="list-group">
        {items.map((item, index) => (
          <li 
            className={selectedIndex === index ? "list-group-item active" : "list-group-item"} 
            key={item} 
            onClick={() => {
                setSelectedIndex(index);
                onSelectItem && onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
