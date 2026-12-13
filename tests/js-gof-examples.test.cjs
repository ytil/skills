const assert = require("node:assert/strict");
const test = require("node:test");
const { SpeedValue } = require("../skills/js-gof/examples/boxing.js");
const {
    Product,
    Creator,
    SHAPES,
    createShape,
} = require("../skills/js-gof/examples/factory-method.js");
const { circle: Circle, square: Square } = SHAPES;
const { accessPolicy } = require("../skills/js-gof/examples/context.js");

test("speed value converts supported units and rejects inherited object keys", () => {
    assert.equal(new SpeedValue(100).kmh, 100);
    assert.ok(Math.abs(new SpeedValue(100).mph - 62.1371) < 0.0001);
    assert.ok(Math.abs(new SpeedValue(100, "mph").kmh - 160.93445) < 0.00001);
    for (const unit of ["toString", "__proto__", "constructor", "knots"]) {
        assert.throws(() => new SpeedValue(100, unit), TypeError);
    }
});

test("factory method creates the default product and accepts an alternate product type", () => {
    const creator = new Creator();
    const product = creator.factoryMethod("value");
    assert.ok(product instanceof Product);
    assert.equal(product.field, "value");
    creator.ProductType = Circle;
    const alternate = creator.factoryMethod(5);
    assert.ok(alternate instanceof Circle);
    assert.equal(alternate.radius, 5);
});

test("shape factory accepts registered shapes and rejects inherited object keys", () => {
    assert.ok(createShape("circle", 3) instanceof Circle);
    assert.equal(createShape("circle", 3).radius, 3);
    assert.ok(createShape("square", 4) instanceof Square);
    assert.equal(createShape("square", 4).side, 4);
    for (const kind of ["toString", "__proto__", "constructor", "triangle"]) {
        assert.throws(() => createShape(kind, 5), /Unknown shape/);
    }
});

test("context access policy denies unknown roles without throwing", () => {
    assert.equal(accessPolicy.check("admin", "read:transactions"), true);
    assert.equal(accessPolicy.check("user", "read:balance"), true);
    assert.equal(accessPolicy.check("user", "read:transactions"), false);
    for (const role of [
        "guest",
        "unknown",
        "toString",
        "__proto__",
        "constructor",
    ]) {
        assert.equal(accessPolicy.check(role, "read:balance"), false);
    }
});
