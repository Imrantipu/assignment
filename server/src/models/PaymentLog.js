import mongoose from "mongoose";

const paymentLogSchema = new mongoose.Schema(
  {
    issue: { type: mongoose.Schema.Types.ObjectId, ref: "Issue", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["success", "failed"], default: "success" },
    providerRef: { type: String },
  },
  { timestamps: true }
);

export const PaymentLog = mongoose.model("PaymentLog", paymentLogSchema);
