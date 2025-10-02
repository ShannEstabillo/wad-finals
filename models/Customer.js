// models/Customer.js
import mongoose from "mongoose";

const CustomerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    dateOfBirth: {
      type: Date,
      required: true,
      // Optional sanity check: disallow future dates
      validate: {
        validator: (v) => !v || v <= new Date(),
        message: "dateOfBirth cannot be in the future",
      },
    },

    memberNumber: {
      type: Number,
      required: true,
      unique: true,
      index: true,
      min: 1,
    },

    // Spec shows a string like: "movies, football, gym, gaming"
    interests: { type: String, trim: true, default: "" },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
      },
    },
    toObject: { virtuals: true },
  }
);

// Hot-reload safe export for Next.js
export default mongoose.models.Customer ||
  mongoose.model("Customer", CustomerSchema);
