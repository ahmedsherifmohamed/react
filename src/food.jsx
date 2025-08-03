
function Food(){
    const food = ["banana🍌", "apple🍎", "orange🍊", "grape🍇", "kiwi🥝"];

    return(
        <ul>
            <li>{food[0]}</li>
            <li>{food[1]}</li>
            <li>{food[2]}</li>
            <li>{food[3]}</li>
            <li>{food[4]}</li>
        </ul>
    );
}

export default Food;