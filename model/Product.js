const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter name"],
    },
    photo: [
      {
        public_id: {
          type: String,
          required: [true, "Please enter Public ID"],
        },
        url: {
          type: String,
          required: [true, "Please enter URL"],
        },
      },
    ],
    price: {
      type: Number,
      required: [true, "Please enter price"],
    },
    stock: {
      type: Number,
      required: [true, "Please enter product stock"],
    },
    description: {
      type: String,
      required: [true, "Please enter discription"],
    },
    category: {
      type: String,
      required: [true, "Please engter product category"],
      trim: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
