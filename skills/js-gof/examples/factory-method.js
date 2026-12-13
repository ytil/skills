"use strict";

class Person {
    constructor(name) {
        this.name = name;
    }

    static factory(name) {
        return new Person(name);
    }
}

class Product {
    constructor(value) {
        this.field = value;
    }
}

class Creator {
    ProductType = Product;

    factoryMethod(...args) {
        return new this.ProductType(...args);
    }
}

class Circle {
    constructor(radius) {
        this.radius = radius;
    }
}

class Square {
    constructor(side) {
        this.side = side;
    }
}

// Registry instead of a switch: keys come from data (config, JSON, input)
const SHAPES = { circle: Circle, square: Square };

const createShape = (kind, size) => {
    if (typeof kind !== "string" || !Object.hasOwn(SHAPES, kind)) {
        throw new Error(`Unknown shape: ${kind}`);
    }
    const Shape = SHAPES[kind];
    return new Shape(size);
};

module.exports = { Person, Product, Creator, SHAPES, createShape };
