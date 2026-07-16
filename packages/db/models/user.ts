import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});

// `models.User ||` avoids OverwriteModelError on hot reload
export const User = models.User || model("User", UserSchema);