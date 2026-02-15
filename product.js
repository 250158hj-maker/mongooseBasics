const DB = "shopApp";
const mongoose = require("mongoose");
mongoose
    .connect(`mongodb://localhost:27017/${DB}`, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log("we're connected!");
    })
    .catch((err) => {
        console.log("Conneciton Error:", err);
    });

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        maxLength: 10,
    },
    price: {
        type: Number,
        required: true,
        min: [0, "priceは0より大きい値にしてください"],
    },
    onSale: {
        type: Boolean,
        default: false,
    },
    categories: {
        type: [String],
        default: ["cycling"],
    },
    qty: {
        online: {
            type: Number,
            default: 0,
        },
        inStore: {
            type: Number,
            default: 0,
        },
    },
    size: {
        type: String,
        enum: {
            values: ["S", "M", "L"],
            message: "サイズはS, M, Lのいずれかしかありません。",
        },
    },
});

productSchema.methods.greet = function () {
    console.log(
        `Hello, ${this.name}(${this.price})を買ってくれてありがとう!!!`,
    );
};

productSchema.methods.toggleOnSale = function () {
    this.onSale = !this.onSale;
    return this.save();
};

productSchema.methods.addCategory = function (newCategory) {
    this.categories.push(newCategory);
    return this.save();
};

productSchema.statics.fireSale = function () {
    return this.updateMany({}, { onSale: true, price: 0 });
};

const Product = mongoose.model("Product", productSchema);

const findProductAndGreet = async () => {
    try {
        const foundProducts = await Product.find({ name: "マウンテンバイク" });
        for (foundProduct of foundProducts) {
            foundProduct.greet();
        }
    } catch (err) {
        console.log(err);
    }
};

const findProductAndToggleOnSale = async () => {
    const foundProduct = await Product.findOne({ name: "helmet" });
    console.log(foundProduct);
    await foundProduct.toggleOnSale();
    console.log(foundProduct);
};

const findProductAndAddCategory = async (newCategory) => {
    const foundProduct = await Product.findOne({ name: "helmet" });
    console.log(foundProduct);
    await foundProduct.addCategory(newCategory);
    console.log(foundProduct);
};

Product.fireSale().then((msg) => console.log(msg));

// findProductAndGreet();
// findProductAndToggleOnSale();
// findProductAndAddCategory("Outo Door");

// const bike = new Product({
//     name: "T-シャツ",
//     price: 5000,
//     size: "XS",
// });

// bike.save()
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// Product.findOneAndUpdate(
//     { name: "タイヤ" },
//     { price: 5000 },
//     { new: true, runValidators: true },
// )
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((err) => {
//         console.log("Error", err);
//     });
