const DB = "personApp";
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

const personSchema = new mongoose.Schema({
    first: String,
    last: String,
});

personSchema
    .virtual("fullName")
    .get(function () {
        return `${this.first} ${this.last}`;
    })
    .set(function (v) {
        this.first = v.substr(0, v.indexOf(" "));
        this.last = v.substr(v.indexOf(" ") + 1);
    });

personSchema.pre("save", async function () {
    console.log("Now Loading...");
});

personSchema.post("save", async function () {
    console.log("Completed!");
});

const Person = mongoose.model("Person", personSchema);
