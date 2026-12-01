const square = {
    type: "square",
    side: 5,
};

const rectangle = {
    type: "rectangle",
    height: 4,
    width: 6,
};

const circle = {
    type: "circle",
    r: 4,
};

function getArea(shape) {
    if (shape.type === "square") {
        return shape.side * shape.side;
    } else if (shape.type === "circle") {
        return Math.PI * shape.r ** 2;
    } else if (shape.type === "rectangle") {
        return shape.height * shape.width;
    } else {
        throw new TypeError("")
    }
}
