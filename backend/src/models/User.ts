import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  username: string;
  xp: number;
  level: number;
  completedFormulas: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 30,
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    completedFormulas: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Auto-calculate level from XP before saving
UserSchema.pre("save", function (next) {
  this.level = Math.floor(this.xp / 500) + 1;
  next();
});

export const User = mongoose.model<IUser>("User", UserSchema);
