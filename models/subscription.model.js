import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Subscription name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    price: {
      type: Number,
      required: [true, "Subscription price is required"],
      min: [0, "Price must be greater than 0"],
    },

    currency: {
      type: String,
      enum: ["Rs", "USD"],
      default: "Rs",
    },

    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly", "yearly"],
      required: [true, "Frequency is required"],
    },

    category: {
      type: String,
      enum: [
        "sports",
        "news",
        "entertainment",
        "politics",
        "technology",
        "other",
      ],
      required: [true, "Subscription category is required"],
    },

    paymentMethod: {
      type: String,
      required: true,
      enum: ["UPI", "Card"],
    },

    status: {
      type: String,
      enum: ["active", "cancelled", "expired"],
      default: "active",
    },

    startDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value <= new Date();
        },
        message: "Start date must be today or in the past",
      },
    },

    renewalDate: {
      type: Date,
      validate: {
        validator: function (value) {
          return value > this.startDate;
        },
        message: "Renewal date must be after start date",
      },
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

subscriptionSchema.pre("save", async function () {
  // Only calculate for new documents
  if (!this.isNew) return;

  if (!this.startDate || !this.frequency) {
    throw new Error("Start date and frequency are required");
  }

  const renewal = new Date(this.startDate);

  switch (this.frequency) {
    case "daily":
      renewal.setDate(renewal.getDate() + 1);
      break;

    case "weekly":
      renewal.setDate(renewal.getDate() + 7);
      break;

    case "monthly":
      renewal.setMonth(renewal.getMonth() + 1);
      break;

    case "yearly":
      renewal.setFullYear(renewal.getFullYear() + 1);
      break;

    default:
      throw new Error("Invalid subscription frequency");
  }

  this.renewalDate = renewal;
});



const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;


